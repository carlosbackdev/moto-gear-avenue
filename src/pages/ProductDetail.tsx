import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { ArrowLeft, ShoppingCart, Minus, Plus, Heart, Package, Truck, Shield, Calendar } from 'lucide-react';
import { Product, ProductVariantGroup, ProductVariantOption } from '@/types/models';
import { productService } from '@/services/product.service';
import { imageService } from '@/services/image.service';
import { useCart } from '@/contexts/CartContext';
import { useWishlist } from '@/contexts/WishlistContext';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { ProductGallery } from '@/components/product/ProductGallery';
import { ProductMarkdown } from '@/components/product/ProductMarkdown';
import { ProductReviews } from '@/components/product/ProductReviews';
import { InstallVideo } from '@/components/product/InstallVideo';
import { OnboardComputerSpecs } from '@/components/product/OnboardComputerSpecs';
import { LeadCaptureModal } from '@/components/shared/LeadCaptureModal';
import { toast } from 'sonner';
import { ONBOARD_COMPUTER_SLUG } from '@/lib/onboard-computer';
import { generateSlug, truncateDescription, DEFAULT_SEO } from '@/lib/seo';
import { getDiscountDetails } from '@/lib/pricing';

function isMobileAppSpecification(label: string) {
  return /^app[\s_]+m[oó]vil$/i.test(label.trim().normalize('NFC'));
}

export default function ProductDetail() {
  const { id, slug } = useParams<{ id: string; slug?: string }>();
  const navigate = useNavigate();
  const { addItem, isInCart } = useCart();
  const { isInWishlist, addToWishlist, removeFromWishlist } = useWishlist();
  const [product, setProduct] = useState<Product | null>(null);
  const [quantity, setQuantity] = useState(1);
  const [loading, setLoading] = useState(true);
  const [selectedVariants, setSelectedVariants] = useState<Record<string, string>>({});
  const [variantError, setVariantError] = useState<string | null>(null);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [leadModalOpen, setLeadModalOpen] = useState(false);

  // Scroll to top when entering product page
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  useEffect(() => {
    if (!id) return;
    
    const fetchProduct = async () => {
      try {
        const data = await productService.getProductById(Number(id));
        
        try {
          const allImages = await imageService.getProductImages(Number(id));
          if (allImages && allImages.length > 0) {
            const processedImages = allImages.map(img => imageService.getFullImageUrl(img.imageUrl));
            data.images = processedImages;
            data.imageUrl = processedImages[0];
          }
        } catch (imageError) {
          console.warn('No se han podido cargar imágenes adicionales:', imageError);
        }
        
        setProduct(data);
        
        // Redirect to URL with slug if missing
        const expectedSlug = generateSlug(data.name);
        if (!slug || slug !== expectedSlug) {
          navigate(`/product/${id}/${expectedSlug}`, { replace: true });
        }
      } catch (error) {
        console.error('Error fetching product:', error);
        setProduct(null);
        toast.error('Este producto no está publicado');
      } finally {
        setLoading(false);
      }
    };
    
    fetchProduct();
  }, [id, navigate, slug]);

  const handleAddToCart = async () => {
    if (!product) return;
    
    const parsedVariants = parseVariants();
    
    // Validar que se hayan seleccionado todas las variantes si existen
    if (parsedVariants.length > 0) {
      const missingVariants = parsedVariants.filter(
        (group) => !selectedVariants[group.groupName]
      );
      
      if (missingVariants.length > 0) {
        setVariantError(`Por favor selecciona: ${missingVariants.map(g => g.groupName).join(', ')}`);
        return;
      }
    }
    
    // Crear string de variante seleccionada
    const variantString = Object.entries(selectedVariants)
      .map(([key, value]) => `${value}`)
      .join(', ');
    
    setVariantError(null);
    await addItem(product, quantity, variantString || undefined);
  };

  const handleToggleWishlist = () => {
    if (!product) return;
    
    if (isInWishlist(product.id)) {
      removeFromWishlist(product.id);
    } else {
      addToWishlist(product);
    }
  };

  const parseVariants = (): ProductVariantGroup[] => {
    if (!product?.variant) return [];
    try {
      const variants = JSON.parse(product.variant);
      return variants.map((v: ProductVariantGroup) => ({
        ...v,
        options: v.options.slice(0, 12) // Máximo 12 opciones para permitir más variantes
      }));
    } catch {
      return [];
    }
  };

  const handleVariantSelect = (groupName: string, option: ProductVariantOption) => {
    setSelectedVariants(prev => ({
      ...prev,
      [groupName]: option.value
    }));
    
    setVariantError(null);

    // Si la variante tiene imagen, cambiar a esa imagen en la galería
    if (option.image && product?.images) {
      const fullImageUrl = imageService.getFullImageUrl(option.image);
      const imageIndex = product.images.findIndex(img => img === fullImageUrl);
      if (imageIndex !== -1) {
        setCurrentImageIndex(imageIndex);
      }
    }
  };

  const formatDeliveryEstimate = (): string => {
    if (!product) return '';
    const estimate = product.deliveryEstimateDays?.trim();
    if (!estimate) return '';
    return /d[ií]as?/i.test(estimate) ? estimate : `${estimate} días`;
  };


  const cleanSpecifications = () => {
    if (!product?.specifications) return null;
    try {
      const specs = JSON.parse(product.specifications);
      // Filtrar "Producto químico de alta preocupación"
      const filtered = Object.entries(specs).filter(([key]) => 
        !key.toLowerCase().includes('químico') && 
        !key.toLowerCase().includes('preocupación')
      );
      return filtered.length > 0 ? Object.fromEntries(filtered) : null;
    } catch {
      return null;
    }
  };

  const productImages = product?.images && product.images.length > 0
    ? product.images
    : [product?.imageUrl || '/placeholder.svg'];

  const variants = parseVariants();
  const deliveryEstimate = formatDeliveryEstimate();
  const cleanedSpecs = cleanSpecifications();

  const incrementQuantity = () => {
    const maximumQuantity = product?.dropshipping ? 99 : (product?.stock ?? 0);
    if (product && quantity < maximumQuantity) {
      setQuantity(quantity + 1);
    }
  };

  const decrementQuantity = () => {
    if (quantity > 1) {
      setQuantity(quantity - 1);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen">
        <p className="text-xl text-muted-foreground mb-4">Producto no encontrado</p>
        <Button onClick={() => navigate('/')}>Volver a MotoGear</Button>
      </div>
    );
  }

  // SEO meta data
  const displayPrice = product.price ?? product.sellPrice ?? 0;
  const discount = getDiscountDetails(product.originalPrice ?? 0, displayPrice);
  const canPurchase = product.purchasable === true;
  const productSlug = generateSlug(product.name);
  const productUrl = `${DEFAULT_SEO.siteUrl}/product/${product.id}/${productSlug}`;
  const productImage = product.imageUrl ? imageService.getFullImageUrl(product.imageUrl) : DEFAULT_SEO.defaultImage;
  const metaDescription = truncateDescription(
    product.description || `${product.name} de MotoGear. ${product.brand ? `Marca: ${product.brand}.` : ''}`
  );
  const metaTitle = `${product.name} | MotoGear`;
  const informationCard = ((cleanedSpecs && Object.keys(cleanedSpecs).length > 0) || product.description) && (
    <Card className="min-w-0">
      <CardHeader><CardTitle>Información del Producto</CardTitle></CardHeader>
      <CardContent>
        <Tabs defaultValue="details" className="w-full">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="details">Detalles</TabsTrigger>
            <TabsTrigger value="specifications">Especificaciones</TabsTrigger>
          </TabsList>
          <TabsContent value="specifications" className="mt-4">
            {cleanedSpecs && Object.keys(cleanedSpecs).length > 0 ? (
              <dl className="divide-y divide-border">
                {Object.entries(cleanedSpecs).map(([key, value]) =>
                  isMobileAppSpecification(key) ? (
                    <div key={key} className="space-y-2 py-4">
                      <dt className="font-semibold text-foreground">App móvil</dt>
                      <dd><ProductMarkdown>{String(value)}</ProductMarkdown></dd>
                    </div>
                  ) : (
                    <div key={key} className="grid gap-1 py-3 [overflow-wrap:anywhere] sm:grid-cols-[minmax(0,8rem)_minmax(0,1fr)] sm:gap-4">
                      <dt className="font-medium text-muted-foreground">{key}</dt>
                      <dd className="whitespace-pre-line text-foreground">{String(value)}</dd>
                    </div>
                  )
                )}
              </dl>
            ) : <p className="text-sm text-muted-foreground">No hay especificaciones disponibles</p>}
          </TabsContent>
          <TabsContent value="details" className="mt-4">
            <ProductMarkdown>{product.description || 'No hay detalles disponibles'}</ProductMarkdown>
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  );

  return (
    <>
      <Helmet>
        <title>{metaTitle}</title>
        <meta name="description" content={metaDescription} />
        <meta name="keywords" content={`${product.name}, ${product.brand || ''}, accesorios moto, ${product.keywords || ''}`} />
        <link rel="canonical" href={productUrl} />
        
        {/* Open Graph */}
        <meta property="og:type" content="product" />
        <meta property="og:title" content={metaTitle} />
        <meta property="og:description" content={metaDescription} />
        <meta property="og:image" content={productImage} />
        <meta property="og:url" content={productUrl} />
        <meta property="og:site_name" content="MotoGear" />
        {displayPrice > 0 && <meta property="product:price:amount" content={displayPrice.toFixed(2)} />}
        <meta property="product:price:currency" content={product.currency || 'EUR'} />
        
        {/* Twitter */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={metaTitle} />
        <meta name="twitter:description" content={metaDescription} />
        <meta name="twitter:image" content={productImage} />
        
        {/* Structured Data */}
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Product",
            "name": product.name,
            "description": product.description || metaDescription,
            "image": productImage,
            "brand": {
              "@type": "Brand",
              "name": product.brand || "MotoGear"
            },
            ...(displayPrice > 0 ? { "offers": {
              "@type": "Offer",
              "url": productUrl,
              "priceCurrency": product.currency || "EUR",
              "price": displayPrice.toFixed(2),
              "availability": canPurchase ? "https://schema.org/InStock" : "https://schema.org/OutOfStock",
              "seller": {
                "@type": "Organization",
                "name": "MotoGear"
              }
            }} : {})
          })}
        </script>
      </Helmet>
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        <Button
          variant="ghost"
          onClick={() => navigate(-1)}
          className="mb-6 gap-2"
        >
          <ArrowLeft className="h-4 w-4" />
          Volver
        </Button>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-12">
          {/* Product Gallery */}
        <div className="space-y-6">
          <ProductGallery 
            images={productImages} 
            productName={product.name}
            initialIndex={currentImageIndex}
          />

          {product.slug !== ONBOARD_COMPUTER_SLUG && informationCard}
        </div>

          {/* Product Info */}
          <div className="space-y-6">
            <div>
              <p className="text-sm text-muted-foreground font-medium uppercase mb-2">
                {product.brand}
              </p>
              <h1 className="text-4xl font-bold mb-4">{product.name}</h1>
              <div className="mb-4 flex flex-wrap items-center gap-3">
                <p className="text-5xl font-bold text-primary">
                  {displayPrice > 0 ? `${displayPrice.toFixed(2)}€` : 'Precio pendiente'}
                </p>
                <Badge variant={canPurchase ? 'default' : 'secondary'}>
                  {canPurchase
                    ? 'Disponible'
                    : product.status === 'OUT_OF_STOCK'
                      ? 'Sin stock'
                      : 'Próximamente'}
                </Badge>
              </div>
              {discount && (
                <div className="mb-4 flex flex-wrap items-center gap-3 text-sm">
                  <span className="text-muted-foreground line-through">Antes {product.originalPrice.toFixed(2)}€</span>
                  <Badge variant="destructive">-{discount.percentage}%</Badge>
                  <span className="font-medium text-green-700">Ahorras {discount.savings.toFixed(2)}€</span>
                </div>
              )}
              {product.lowStock && canPurchase && (
                <p className="text-sm font-medium text-amber-600">Últimas {product.stockQuantity} unidades</p>
              )}
            </div>

            {/* Delivery Info - Destacado */}
            {deliveryEstimate && (
              <Card className="bg-primary/5 border-primary/20">
                <CardContent className="p-4">
                  <div className="flex items-center gap-3">
                    <Calendar className="h-6 w-6 text-primary" />
                    <div>
                      <p className="text-sm font-medium">Plazo estimado de entrega</p>
                      <p className="text-lg font-bold text-primary">{deliveryEstimate}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}

            {product.keywords && (
              <div>
                <h3 className="text-sm font-semibold mb-2">Relacionado</h3>
                <div className="flex flex-wrap gap-1">
                  {product.keywords.split(',').slice(0, 6).map((keyword, idx) => (
                    <Badge
                      key={idx} 
                      variant="outline" 
                      className="text-xs"
                    >
                      {keyword.trim()}
                    </Badge>
                  ))}
                </div>
              </div>
            )}

            {/* Variantes del Producto */}
            {variants.length > 0 && (
              <div>
                <h2 className="text-xl font-semibold mb-3">Opciones disponibles</h2>
                {variants.map((variantGroup, idx) => (
                  <div key={idx} className="mb-4">
                    <p className="text-sm font-medium mb-2">{variantGroup.groupName}</p>
                    <div className="flex flex-wrap gap-2">
                      {variantGroup.options.map((option, optIdx) => (
                        <Button
                          key={optIdx}
                          variant={selectedVariants[variantGroup.groupName] === option.value ? 'default' : 'outline'}
                          size="sm"
                          onClick={() => handleVariantSelect(variantGroup.groupName, option)}
                          className="flex items-center gap-2"
                        >
                          {option.image && (
                            <img 
                              src={imageService.getFullImageUrl(option.image)}
                              alt={option.value}
                              className="w-6 h-6 object-cover rounded"
                            />
                          )}
                          {option.value}
                          {option.extraPrice > 0 && ` (+${option.extraPrice.toFixed(2)}€)`}
                        </Button>
                      ))}
                    </div>
                  </div>
                ))}
                
                {variantError && (
                  <div className="text-sm text-destructive bg-destructive/10 p-3 rounded-lg mt-2">
                    {variantError}
                  </div>
                )}
              </div>
            )}


            <div>

              {/* Quantity Selector */}
              <div className="flex items-center space-x-4 mb-6">
                <span className="text-sm font-medium">Cantidad:</span>
                <div className="flex items-center border border-border rounded-lg">
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={decrementQuantity}
                    disabled={quantity <= 1}
                  >
                    <Minus className="h-4 w-4" />
                  </Button>
                  <span className="px-6 py-2 font-semibold">{quantity}</span>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={incrementQuantity}
                    disabled={!canPurchase || quantity >= (product.dropshipping ? 99 : (product.stock ?? 0))}
                  >
                    <Plus className="h-4 w-4" />
                  </Button>
                </div>
              </div>

              {/* Add to Cart and Wishlist Buttons */}
              <div className="space-y-3">
                <div className="flex gap-3">
                  <Button
                    size="lg"
                    className="flex-1 gap-2"
                    onClick={canPurchase ? handleAddToCart : () => setLeadModalOpen(true)}
                  >
                    <ShoppingCart className="h-5 w-5" />
                    {canPurchase
                      ? (isInCart(product.id) ? 'Añadir más al carrito' : 'Añadir al carrito')
                      : product.status === 'OUT_OF_STOCK'
                        ? 'Avisarme cuando vuelva'
                        : 'Consultar disponibilidad'}
                  </Button>
                </div>
                
                {isInCart(product.id) && (
                  <div className="flex items-center justify-between gap-3 rounded-lg bg-green-50 p-2 text-sm font-medium text-green-600 dark:bg-green-950/20">
                    <span>✓ Este producto ya está en tu carrito</span>
                    <Button size="sm" variant="outline" onClick={() => navigate('/cart')}>Ver carrito</Button>
                  </div>
                )}
              </div>

              {/* Trust Badges */}
              <Card>
                <CardContent className="p-4 space-y-3">
                  <div className="flex items-center gap-3 text-sm">
                    <Package className="h-5 w-5 text-primary" />
                    <span>Gastos de envío calculados en el carrito</span>
                  </div>
                  {deliveryEstimate && (
                    <div className="flex items-center gap-3 text-sm">
                      <Truck className="h-5 w-5 text-primary" />
                      <span>Entrega estimada: {deliveryEstimate}</span>
                    </div>
                  )}
                  <div className="flex items-center gap-3 text-sm">
                    <Shield className="h-5 w-5 text-primary" />
                    <span>Garantía y condiciones definitivas visibles antes de confirmar la compra</span>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>

        {product.slug === ONBOARD_COMPUTER_SLUG && (
          <div className="mb-12 grid grid-cols-1 items-start gap-6 lg:grid-cols-2">
            <OnboardComputerSpecs />
            {informationCard}
          </div>
        )}

        {product.slug === ONBOARD_COMPUTER_SLUG && <InstallVideo />}

        {/* Reviews Section */}
        <ProductReviews productId={product.id} />
      </div>
    </div>

    <LeadCaptureModal
      open={leadModalOpen}
      onOpenChange={setLeadModalOpen}
      source="EARLY_ACCESS"
      productSlug={product.slug}
    />
    </>
  );
}

import { LocalProduct, MetaProduct } from "./interfaces/products.interface";

export function mapToMetaProduct(p: LocalProduct): MetaProduct {
  const priceValue = Object.values(p.price)[0] || "0";
  const baseUrl = "https://alsuper.joinposter.com"; // TODO: customize your base URL
  const price = Math.round(parseFloat(priceValue) * 100).toString();

  return {
    // retailer_id: `SKU-${p.product_id}`,
    retailer_id: `${p.product_id}`,
    name: p.product_name,
    description: `${p.category_name}${p.color ? " - " + p.color : ""}`,
    url: `${baseUrl}/products/${p.product_id}`,
    image_url: `${baseUrl}${p.photo.startsWith("/") ? p.photo : "/" + p.photo}`,
    brand: "Hey kiko",
    price,
    currency: "MXN",
    availability: p.out === 0 ? "in stock" : "out of stock",
    condition: "new",
    availability_circle_origin: {
      latitude: 25.539998458348265,
      longitude: -103.35715850410897,
    },
    availability_circle_radius_unit: "10.123",
    availability_circle_radius: "km",
    // availability_polygon_coordinates: [
    //   {
    //     latitude: 25.539998458348265,
    //     longitude: -103.35715850410897,
    //   },
    // ],
    address: {
      street: "Calzada de la Campana S/N",
      city: "Torreón",
      region: "COAH",
      postal_code: "27083",
      country: "MX",
    },
    // availability_address: {
    //   street: "Calzada de la Campana S/N",
    //   city: "Torreón",
    //   region: "COAH",
    //   postal_code: "27083",
    //   country: "MX",
    // },
  } as MetaProduct;
}

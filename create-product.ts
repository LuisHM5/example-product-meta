import {
  FacebookAdsApi,
  ProductCatalog,
  ProductCatalogLocalizationSettings,
  ProductItemLocalInfo,
  ProductItemLocalInfoLatLongShape,
} from "facebook-nodejs-business-sdk";
import { mapToMetaProduct } from "./mappers"; // assume code above is in mappers.ts

export async function createProduct() {
  const accessToken = process.env.FB_ACCESS_TOKEN as string;
  const catalogId = process.env.FB_CATALOG_ID as string;
  FacebookAdsApi.init(accessToken);

  const catalog = new ProductCatalog(catalogId);
  const localInventory = new ProductItemLocalInfo();
  const localInventory2 = new ProductItemLocalInfoLatLongShape();

  // Example local product
  const localProduct = {
    barcode: "",
    category_name: "Top screen",
    product_name: "Bola de arroz de res",
    photo: "/upload/pos_cdb_453747/menu/product_1762713760_6.png",
    price: { "1": "2000" },
    product_id: "6",
    color: "grey",
    out: 20,
  } as any;

  const metaProduct = mapToMetaProduct(localProduct);

  try {
    // const product = await catalog.createProduct([], metaProduct);
    const products = await catalog.getProducts([], { limit: 50 }); // returns a Cursor

    for (const product of products) {
      console.log(product.id, product.name);
      for (const key of Object.keys(product)) {
        console.log(key, product[key]);
      }
    }

    // Load and iterate additional pages
    while (products.hasNext()) {
      const nextPage = await products.next();
      for (const product of nextPage) {
        console.log(product.id, product.name);
      }
    }

    // console.log("✅ Meta product created:", products);
    const product = await catalog.createProduct([], metaProduct);
    // const product = await catalog.createProductFeed([], metaProduct);
    console.log("✅ Meta product created:", product);
  } catch (error) {
    console.log("error", error);
  }
}

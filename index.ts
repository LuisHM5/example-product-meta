import fs from "fs";
import dotenv from "dotenv";
dotenv.config({ path: [".env"] });
import { createProduct } from "./create-product";
const main = async () => {
  // const productcs = await fetch(
  //   "https://alsuper.joinposter.com/api/menu.getProducts?token=403794:2223053f84f4f55e38eea29b29c60e26&fiscal=0"
  // );
  // const productcsjson = await productcs.json();
  // fs.writeFileSync("productcs.json", JSON.stringify(productcsjson));
  await createProduct();
};

main();

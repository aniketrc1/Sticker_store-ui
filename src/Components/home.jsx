import PageHeading from "./PageHeading";
import ProductListing from "./ProductListing";
import Products from "../data/Products";

export default  function Home()
{
    return(
      <div className="home-container">
         <PageHeading  title="Explore Eazy Sticker">
            Add a touch of creativity to your space with our wide range of fun and
        unique stickers. Perfect for any occasion!
         </PageHeading>

        <ProductListing  products={Products} />

         
      </div>

    );

}
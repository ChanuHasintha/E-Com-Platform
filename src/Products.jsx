import { useState } from "react";
import ProductCard from "./ProductCard";
import { Separator } from "@radix-ui/react-separator";
import Tab from "./Tab";

function Products() {

    const products = [
        {
          categoryId: "1",
          image: "/iwatch.jpg",
          _id: "1",
          name: "AirPods Max",
          price: "549.00",
          description:
            "Lorem ipsum dolor sit amet consectetur adipisicing elit. Quas, sequi?",
        },
        {
          categoryId: "3",
          image: "/iwatch.jpg",
          _id: "2",
          name: "Echo Dot",
          price: "99.00",
          description:
            "Lorem ipsum dolor sit amet consectetur adipisicing elit. Quas, sequi?",
        },
        {
          categoryId: "2",
          image: "/iwatch.jpg",
          _id: "3",
          name: "Galaxy Pixel Buds",
          price: "99.00",
          description:
            "Lorem ipsum dolor sit amet consectetur adipisicing elit. Quas, sequi?",
        },
        {
          categoryId: "1",
          image: "/iwatch.jpg",
          _id: "4",
          name: "Bose QuiteComfort",
          price: "249.00",
          description:
            "Lorem ipsum dolor sit amet consectetur adipisicing elit. Quas, sequi?",
        },
        {
          categoryId: "3",
          image: "/iwatch.jpg",
          _id: "5",
          name: "Bose SoundLink",
          price: "119.00",
          description:
            "Lorem ipsum dolor sit amet consectetur adipisicing elit. Quas, sequi?",
        },
        {
          categoryId: "5",
          image: "/iwatch.jpg",
          _id: "6",
          name: "Apple Watch 9",
          price: "699.00",
          description:
            "Lorem ipsum dolor sit amet consectetur adipisicing elit. Quas, sequi?",
        },
        {
          categoryId: "4",
          image: "/iwatch.jpg",
          _id: "7",
          name: "Apple Iphone 15",
          price: "1299.00",
          description:
            "Lorem ipsum dolor sit amet consectetur adipisicing elit. Quas, sequi?",
        },
        {
          categoryId: "4",
          image: "/iwatch.jpg",
          _id: "8",
          name: "Galaxy Pixel 8",
          price: "549.00",
          description:
            "Lorem ipsum dolor sit amet consectetur adipisicing elit. Quas, sequi?",
        },
      ];
    
      const categories = [
        { _id: "ALL", name: "All" },
        { _id: "1", name: "Headphones" },
        { _id: "2", name: "Earbuds" },
        { _id: "3", name: "Speakers" },
        { _id: "4", name: "Mobile Phones" },
        { _id: "5", name: "Smart Watches" },
      ];
    
      const [selectedCategoryId, setSelectedCategoryId] = useState("ALL");
      const filteredProducts =
        selectedCategoryId === "ALL"
          ? products
          : products.filter((product) => product.categoryId === selectedCategoryId);
    
        const handleTabClick = (_id) => {
            setSelectedCategoryId(_id)
        }
    

        return (
          <section className="px-8 py-8">
              <h2 className="text-4xl font-bold">Our Top Products</h2>
              <Separator className="mt-2" />
              <div className="mt-4 flex items-center gap-4">
                {categories.map((category) => (
                  <div>{category.name}</div>
                ))}
              </div>
              <div className="mt-4 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
                  {filteredProducts.map((product) => (
                      <ProductCard
                          key={product._id}
                          name={product.name}
                          price={product.price}
                          image={product.image}
                          description={product.description}
                      />
                  ))}
              </div>
          </section>
      );
  }
  
  export default Products;

import Hero from "./Hero";
import Navigation from "./Navigation"; 
//import {Button} from "@/components/ui/button";
//import {Button} from "./../src/components/ui/button.jsx";
//import Button from "./Button";
import { Button } from "./components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"

import "./App.css"
//import { Badge } from "lucide-react";
import { Badge } from "@/components/ui/badge"
import Products from "./Products";



function App() {
  const name = "chanu";
  const cartCount = 2 ;


  return (
    <div>
      <Navigation name={name} cartCount={cartCount} />
      <Hero />
   

      <div className="p-4 w-4" >
        <Button >Next</Button>

        <div className="p-4 w-96 h-50">
        <Card className= "border-spacing-20"> 
  <CardHeader>
  <div className="w-4 h-5">
    <Badge>New</Badge>
    </div>
    <CardTitle>Card Title</CardTitle>
    <CardDescription>Card Description</CardDescription>
  </CardHeader>
  <CardContent>
    <p>Card Content</p>
  </CardContent>
  <CardFooter>
    <p>Card Footer</p>
  </CardFooter>
  <div className="w-4 p-4">
  <Button>Buy Now</Button>
  </div>
</Card>
</div>
      </div>

      <Products/>
    </div>

  
  );
}

export default App;

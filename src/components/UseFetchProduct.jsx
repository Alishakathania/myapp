import axios from "axios";
import { useEffect, useState } from "react";


export default function UseFetchProduct(url) {
    const [product, setProduct] = useState([]);
  const [errors, setErrors] = useState(null);

  

  useEffect(() => {
    if(!url) return ;
    const fetchProducts = async () => {
    try {
      const res = await fetch(url);
        const json = await res.json();
        setProduct(json);
    } catch (err) {
      console.log("error", err);
      setErrors("Invalid data");
    }
  }
    fetchProducts();
  },[url]);

  return {product ,errors}
}

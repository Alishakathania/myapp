import { useEffect, useRef, useState } from 'react'
import styled from 'styled-components'
import ImageSlider from '../components/ImageSlider';
import axios from 'axios';

export default function Test() {

    const [product, setProduct] = useState([]);
  const [error, setError] = useState(null);

  const detailRef = useRef(null);

   const fetchProducts = async () => {
    try {
      const res = await axios.get("https://api.escuelajs.co/api/v1/products");
      console.log(res.data, "res");
      setProduct(res.data);
    } catch (error) {
      console.log(error, "error");
      setError("Invalid data");
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const [selectedProduct, setSelectedProduct] = useState(null);

   useEffect(() => {
    if (selectedProduct && detailRef.current) {
      detailRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [selectedProduct]);


  if (error) return <p>{error}</p>;
  console.log(product, "product");
  return(
    <Root>
         <div >
         <ImageSlider/>
      </div>


        <div
        ref={detailRef}
        style={{
          padding: "20px",
          border: "1px solid #ccc",
          borderRadius: "10px",
          marginBottom: "40px",
          textAlign: "center",
        }}
      >
        <h2>{selectedProduct.title}</h2>
        <img
          src={selectedProduct.image}
          alt={selectedProduct.title}
          width="200"
          style={{ borderRadius: "8px" }}
        />
        <p style={{ fontSize: "18px", margin: "10px 0" }}>₹ {selectedProduct.price}</p>
        <p>{selectedProduct.description}</p>
      </div>

      {/* You may also like section */}
      <h3 style={{ marginBottom: "20px" }}>You may also like</h3>
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: "20px",
          justifyContent: "center",
        }}
      ></div>
      
      <div className="products">
        {product.map((data, index) => (
          <div key={index} className="product_container">
            <img src={data.image} alt={data.title} width="150" height="150" />
            <p>{data.title}</p>
            <p>₹{data.price}</p>
          </div>
        ))}
      </div>
    </Root>
  )
}

const Root = styled.div`
 .banner{
    display: flex;
    flex-direction: column;
    align-items: center;
    padding:20px;
}


    .product_container{
    width:300px;
    height:200px;
    background:white;
    border-radius:20px;
    display:flex;
    flex-direction:column;
    gap:10px;
    align-items: center;
    box-shadow: 0 0 10px rgba(0,0,0,0.2);
    backdrop-filter: blur(20px); 
    padding: 10px;
   
    
    }
    
    .products{
    display:flex;
    flex-wrap: wrap;
    justify-content: center;
    gap: 30px;
 

    }

    
    .product_container img{
    height: 90px;
    width:80px;
    padding:8px;
    background: gainsboro
    
    }

    
    .img{
    width: 100%;
    height:auto;
    }

    
    .images{
    background:black;
    padding:20px;
    width: auto;
    }

`

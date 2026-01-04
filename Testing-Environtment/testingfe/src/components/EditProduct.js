import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import axios from "axios";

const EditProduct = () => {
  const [title, setTitle] = useState("");
  const [price, setPrice] = useState("");
  const navigate = useNavigate();
  const { id } = useParams();

  useEffect(() => {
    getData();
  }, []);

  const getData = async (e) => {
    const response = await axios.get(`http://localhost:8080/products/${id}`);
    setTitle(response.data[0].title);
    setPrice(response.data[0].price);
  };

  const editProduct = async (e) => {
    e.preventDefault();
    await axios.patch(`http://localhost:8080/products/${id}`, {
      title: title,
      price: price,
    });
    navigate("/");
  };
  return (
    <div>
      <form onSubmit={editProduct}>
        <div className="field">
          <label className="label">Title</label>
          <input type="text" className="input" placeholder="Title" value={title} onChange={(e) => setTitle(e.target.value)}></input>
        </div>
        <div className="field">
          <label className="label">Price</label>
          <input type="text" className="input" placeholder="Price" value={price} onChange={(e) => setPrice(e.target.value)}></input>
        </div>
        <div className="field">
          <button className="button is-primary">Save</button>
        </div>
      </form>
    </div>
  );
};

export default EditProduct;

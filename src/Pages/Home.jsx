import React, { useEffect, useState } from "react";
import api from "../Services/Api";
import Styles from "../Styles/Home.module.css";

import upperbanner from "../assets/Images/UpperBanner.png";
import lowerbanner from "../assets/Images/LowerBanner.png";

function Home() {

  const [homeRecipes, setHomeRecipes] = useState([]);

  useEffect(() => {
    api.get("/recipes?sortBy=rating&order=desc&limit=4")
      .then((res) => {
        setHomeRecipes(res.data.recipes);
      })
      .catch((err) => console.log(err));
  }, []);

  return (
    <div>

      {/* ---------- HERO BANNER ---------- */}
      <section className={Styles.upperBanner}>
        <img src={upperbanner} alt="Food Banner" />
      </section>


      {/* ---------- RECIPE SECTION ---------- */}
      <section>

        {/* category placeholder */}
        <div>
          {/* categories later */}
        </div>

        {/* recipe cards */}
        <div className={Styles.recipeGrid}>
          {homeRecipes.map((items) => (
            <div key={items.id} className={Styles.recipeCard}>

              <img
                src={items.image}
                alt={items.name}
                className={Styles.recipeImage}
              />

              <div className={Styles.recipeContent}>

                <h3 className={Styles.recipeTitle}>
                  {items.name}
                </h3>

                <div className={Styles.recipeMeta}>

                  <span style={{ display: "flex", alignItems: "center", gap: "5px" }}>
                    <i className="bi bi-star-fill" style={{ color: "#facc15" }}></i>
                    {items.rating}
                  </span>

                    <span className={Styles.tag}>
                    {items.cuisine}
                  </span>

                  {/* <span style={{ display: "flex", alignItems: "center", gap: "5px" }}>
                    <i className="bi bi-stopwatch"></i>
                    {items.cookTimeMinutes} min
                  </span> */}

                </div>

                <div className={Styles.tagContainer}>

                  
                  <button className={Styles.ButtonCart}>
                    Add to Cart
                  </button>

                </div>

              </div>
            </div>
          ))}
        </div>

      </section>


      {/* ---------- OFFER BANNER ---------- */}
      <section className={Styles.lowerBanner}>
        <img src={lowerbanner} alt="Offer Banner" />
      </section>


      {/* ---------- FEATURES SECTION ---------- */}
      <section>

        <div>
          {/* Fast Delivery */}
        </div>

        <div>
          {/* Fresh Ingredients */}
        </div>

        <div>
          {/* Best Quality */}
        </div>

      </section>

    </div>
  );
}

export default Home;
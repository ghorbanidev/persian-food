"use client"

import { useState } from "react";
import { ProductCard } from "../product-card";
import { TabNavigationProps } from "./types/tab-navigation-props.type";


export default function TabNavigation({ tabList, tabPanel }: TabNavigationProps) {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <div className="tab-section">
      <div className="tab-list-wrapper">
        <ul className="tab-list">
          {tabList.map((tab, index) => (
            <li
              key={`${tab}-${index}`}
              className={`tab-item ${index === activeIndex ? 'bg-black text-white' : ''}`}
              onClick={() => setActiveIndex(index)}
            >
              {tab}
            </li>
          ))}
        </ul>
      </div>

      <div className="tab-panel-grid">
        {tabPanel[activeIndex]?.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}

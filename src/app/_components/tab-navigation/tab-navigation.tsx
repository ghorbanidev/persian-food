"use client"

import { useState } from "react";
import { ProductCard } from "../product-card";
import { TabNavigationProps } from "./types/tab-navigation-props.type";


export default function TabNavigation({ tabList, tabPanel }: TabNavigationProps) {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <div className="w-full">
      <div className="flex gap-2 justify-center overflow-x-auto my-11">
        <ul className="flex gap-2">
          {tabList.map((tab, index) => (
            <li
              key={`${tab}-index`}
              className={`whitespace-nowrap cursor-pointer px-4 py-2 text-sm font-medium transition-colors rounded-full ${index === activeIndex ? "bg-black text-white" : ""}`}
              onClick={() => setActiveIndex(index)}
            >
              {tab}
            </li>
          ))}
        </ul>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
        {tabPanel[activeIndex]?.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}

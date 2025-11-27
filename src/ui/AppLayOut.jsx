import { Outlet, useNavigation } from "react-router-dom";
import CartOverview from "../features/cart/CartOverview";
import Header from "./Header";
import { useState } from "react";
import { Loading } from "./Loading";
import Home from "./Home";
import { useSelector } from "react-redux";

export const AppLayOut = () => {
  const navigation = useNavigation();
  const isLoading = navigation.state === "loading";
  // console.log(navigation);
  return (
    <div className="grid h-screen bg-slate-50 grid-rows-[auto_1fr_auto]">
      {isLoading && <Loading />}
      <Header />
      <div className="overflow-scroll">
      <main className=" max-w-3xl mx-auto ">
        <Outlet />
      </main>
      </div>
       <footer>
        <CartOverview />
      </footer>
  
    </div>
  );
};

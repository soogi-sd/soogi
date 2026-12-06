import { useEffect } from "react";
import Footer from "./components/Footer";
import Header from "./components/Header";
import Cart from "./pages/Cart";
import Favs from "./pages/Favs";
import Home from "./pages/Home";
import Listing from "./pages/Listing";
import Product from "./pages/Product";
import Soon from "./pages/Soon";
import Add from "./pages/Add";
import MyAds from "./pages/MyAds";
import Admin from "./pages/Admin";
import Login from "./pages/Login";
import Terms from "./pages/Terms";
import Help from "./pages/Help";
import About from "./pages/About";
import { Contact, Points, Featured } from "./pages/Info";
import "./launch.css";
import "./add.css";
import { useHash } from "./router";
import { useStore } from "./store";

export default function App() {
  const [r, a] = useHash();
  const { toast, refreshMarket } = useStore();
  // نجيب أحدث الإعلانات كل ما الزائر ينتقل لصفحة (عشان يشوف الإعلانات الجديدة بدون ريفريش)
  useEffect(() => { refreshMarket(); }, [r, refreshMarket]);
  let page;
  if (r === "item") page = <Product id={a} />;
  else if (r === "cat") page = <Listing catId={a} />;
  else if (r === "search") page = <Listing query={decodeURIComponent(a || "")} />;
  else if (r === "cart") page = <Cart />;
  else if (r === "favs") page = <Favs />;
  else if (r === "add") page = <Add />;
  else if (r === "login") page = <Login />;
  else if (r === "admin") page = <Admin />;
  else if (r === "my") page = <MyAds sent={a === "sent"} saved={a === "saved"} />;
  else if (r === "edit") page = <Add editId={a} key={a} />;
  else if (r === "terms") page = <Terms />;
  else if (r === "help") page = <Help />;
  else if (r === "about") page = <About />;
  else if (r === "contact") page = <Contact />;
  else if (r === "points") page = <Points />;
  else if (r === "featured") page = <Featured />;
  else if (r === "soon") page = <Soon id={a} />;
  else page = <Home />;
  return (
    <>
      <Header />
      <main>{page}</main>
      <Footer />
      <div className={"toast" + (toast ? " show" : "")} role="status">{toast}</div>
    </>
  );
}

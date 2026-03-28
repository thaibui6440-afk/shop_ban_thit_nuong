import SilderComponent from "../../components/SliderComponent/SilderComponent";
import TypeProduct from "../../components/TypeProduct/TypeProducts";
import { WrapperButtonMore, WrapperProduct, WrapperTypeProduct } from "./style";
import slider1 from "../../assets/images/slider-thit-nuong.png";
import slider2 from "../../assets/images/Slider2.avif";
import slider3 from "../../assets/images/Slider3.avif";
import slider4 from "../../assets/images/Slider4.avif";
import slider5 from "../../assets/images/Slider5.avif";
import slider6 from "../../assets/images/Slider6.avif";
import CardComponent from "../../components/CardComponent/CardComponent";
function HomePage() {
  const arr = ["Bò", "Heo", "Hải Sản"];
  return (
    <>
      <div
        style={{
          width: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          padding: 0,
          backgroundColor: "var(--color-container)",
        }}
      >
        <div
          style={{
            display: "flex",
            width: "100%",
            background: "var(--white-color)",
            justifyContent: "center",
            marginBottom: "1px",
          }}
        >
          <WrapperTypeProduct>
            {arr.map((item) => {
              return <TypeProduct name={item} key={item} />;
            })}
          </WrapperTypeProduct>
        </div>
        <div
          id="container"
          style={{
            width: "1270px",
            borderRadius: "8px",
            marginTop: "20px",
            boxShadow: " 0 3px 12px rgba(0, 0, 0, .13)",
            gap: "0",
            backgroundColor: "var(--white-color)",
            padding: "10px 0",
            height: "auto",
          }}
        >
          <SilderComponent
            arrImages={[slider1, slider1, slider1, slider1, slider1, slider1]}
          />
          <WrapperProduct>
            <CardComponent />
            <CardComponent />
            <CardComponent />
            <CardComponent />
            <CardComponent />
            <CardComponent />
            <CardComponent />
            <CardComponent />
            <CardComponent />
            <CardComponent />
            <CardComponent />
            <CardComponent />
            <CardComponent />
          </WrapperProduct>
          <div
            style={{
              width: "100%",
              display: "flex",
              justifyContent: "center",
              marginTop: "10px",
            }}
          >
            <WrapperButtonMore
              textButton="Xem thêm"
              type="outlie"
              styleButton={{
                border: "1px solid var(--primary-color)",
                backgroundColor: "var(--white-color)",
                width: "240px",
                height: "38px",
                borderRadius: "4px",
              }}
              styleTextButton={{
                color: "var(--primary-color)",
                fontWeight: "600",
              }}
            >
              <span style={{ color: "var(--primary-color)" }}>Xem thêm</span>
            </WrapperButtonMore>
          </div>
          {/* <NavbarComponent /> */}
        </div>
      </div>
    </>
  );
}
export default HomePage;

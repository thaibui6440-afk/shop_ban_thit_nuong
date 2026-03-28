import { Col, Row, Image, Input } from "antd";
import { StarFilled, PlusOutlined, MinusOutlined } from "@ant-design/icons";
import {
  WrapperButtonBuy,
  WrapperButtonMethodBuy,
  WrapperImageLargeProductDetail,
  WrapperQualityProduct,
  WrapperStyleNameProduct,
  WrapperTextAddressProduct,
  WrapperTextPriceProduct,
} from "./style";
import ButtonComponent from "../ButtonComponent/ButtonComponent";
import image from "../../assets/images/combo-de-nuong.jpg";
// import imagesmall from "../../assets/images/combo-de-nuong.jpg";
import bannerforbuy from "../../assets/images/bannerforbuy.webp";

import { WrapperStyleTextSell } from "../../components/CardComponent/Style";
function ProductDetailComponent() {
  return (
    <Row
      style={{
        width: "1270px",
        display: "flex",
        flexWrap: "nowrap",
        justifyContent: "center",
        padding: "20px 40px",
        backgroundColor: "var(--white-color)",
        borderRadius: "8px",
        
      }}
    >
      <Col
        span={14}
        style={{
          background: "#fff",
          borderRadius: "4px",
          marginRight: "20px",
          padding: "10px 0",
          border: "1px solid var(--border-color)",
          boxShadow: "rgba(0, 0, 0, 0.13) 0px 3px 12px",
          alignItems: "center",
          display: "flex",
        }}
      >
        <WrapperImageLargeProductDetail>
          <Image width="100%" height="100%" preview={false} src={image}></Image>
        </WrapperImageLargeProductDetail>
        {/* <Row style={{ paddingLeft: "30px" }}>
          <Col span={3}>
            <Image preview={false} src={imagesmall}></Image>
          </Col>
          <Col span={3}>
            <Image preview={false} src={imagesmall}></Image>
          </Col>
          <Col span={3}>
            <Image preview={false} src={imagesmall}></Image>
          </Col>
          <Col span={3}>
            <Image preview={false} src={imagesmall}></Image>
          </Col>
          <Col span={3}>
            <Image preview={false} src={imagesmall}></Image>
          </Col>
          <Col span={3}>
            <Image preview={false} src={imagesmall}></Image>
          </Col>
          <Col span={3}>
            <Image preview={false} src={imagesmall}></Image>
          </Col>
          <Col span={3}>
            <Image preview={false} src={imagesmall}></Image>
          </Col>
        </Row> */}
      </Col>
      <Col
        style={{
          backgroundColor: "var(--white-color)",
          borderRadius: "4px",
          flex: "none",
          border: "1px solid var(--border-color)",
          padding: "20px",
          boxShadow: "rgba(0, 0, 0, 0.13) 0px 3px 12px",
        }}
        span={10}
      >
        <div style={{ width: "100%" }}>
          <WrapperStyleNameProduct>
            Dẻ sườn Hoàng đế & Dẻ sườn xốt Galbi
          </WrapperStyleNameProduct>
          <div>
            <StarFilled
              style={{ fontSize: "12px", color: "var(--star-color)" }}
            />
            <StarFilled
              style={{ fontSize: "12px", color: "var(--star-color)" }}
            />
            <StarFilled
              style={{ fontSize: "12px", color: "var(--star-color)" }}
            />
            <StarFilled
              style={{ fontSize: "12px", color: "var(--star-color)" }}
            />
            <StarFilled
              style={{ fontSize: "12px", color: "var(--star-color)" }}
            />

            <WrapperStyleTextSell style={{ fontSize: "15px" }}>
              Đã bán 1000+
            </WrapperStyleTextSell>
          </div>
          <WrapperTextPriceProduct>
            <h1>850.000đ</h1>
          </WrapperTextPriceProduct>
          <WrapperTextAddressProduct>
            <span>Giao đến </span>
            <span className="address">Long Xuyên An Giang</span>
            <span className="change-adress">-Đổi địa chỉ</span>
          </WrapperTextAddressProduct>
          <WrapperQualityProduct>
            <div style={{ display: "flex", fontSize: "1.6rem" }}>
              <div style={{ marginRight: "8px" }}>Số lượng </div>
              <div style={{ marginRight: "8px" }}>: </div>
            </div>

            <div style={{ display: "flex" }}>
              <ButtonComponent
                size="small"
                styleButton={{
                  borderRadius: "0",
                  height: "32px",
                  padding: "0 20px",
                }}
                icon={<PlusOutlined />}
              ></ButtonComponent>
              <Input
                style={{
                  width: "20%",
                  borderRadius: "0",
                  borderLeft: "none",
                  borderRight: "none",
                }}
              ></Input>
              <ButtonComponent
                size="small"
                styleButton={{
                  height: "32px",
                  borderRadius: "0",
                  padding: "0 20px",
                }}
                icon={<MinusOutlined />}
              ></ButtonComponent>
            </div>
          </WrapperQualityProduct>
          <WrapperButtonMethodBuy>
            <WrapperButtonBuy
              styleButton={{
                width: "100%",
                background: "var(--primary-color)",
                height: "56px",
              }}
            >
              <div style={{ color: "var(--white-color)" }}>
                <div>THANH TOÁN TIỀN MẶT</div>
                <div>Giao tận nơi hoặc nhận tại cửa hàng</div>
              </div>
            </WrapperButtonBuy>

            <WrapperButtonBuy
              styleButton={{
                width: "100%",
                background: "#e42545",
                height: "56px",
              }}
            >
              <div style={{ color: "var(--white-color)" }}>
                <div>THANH TOÁN QUA THẺ</div>
                <div>Visa, MasterCard, JCB, Amax</div>
              </div>
            </WrapperButtonBuy>
          </WrapperButtonMethodBuy>
          <div style={{ marginTop: "20px" }}>
            <Image
              width="100%"
              height="120px"
              preview={false}
              src={bannerforbuy}
            ></Image>
          </div>
        </div>
      </Col>
    </Row>
  );
}

export default ProductDetailComponent;

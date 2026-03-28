import { Col, Pagination, Row } from "antd";
import CardComponent from "../../components/CardComponent/CardComponent";
import NavbarComponent from "../../components/NavbarComponent/NavbarComponent";
import { WrapperNavbar, WrapperProduct } from "./style";

function TypeProductPage() {
  const onChange = () => {};
  return (
    <div
      style={{
        backgroundColor: "var(--color-container)",
        display: "flex",
        justifyContent: "center",
      }}
    >
      <Row
        style={{
          width: "1270px",
          flexWrap: "nowrap",
          background: "var(--white-color)",
          borderRadius: "4px",
          padding: "20px",
        }}
      >
        <WrapperNavbar span={4}>
          <NavbarComponent />
        </WrapperNavbar>
        <Col
          span={20}
          style={{
            display: "flex",
            flexDirection: "column",
          }}
        >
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
          </WrapperProduct>
          <Pagination
            showQuickJumper
            defaultCurrent={2}
            total={500}
            onChange={onChange}
            style={{
              display: "flex",
              justifyContent: "center",
              marginTop: "20px",
            }}
          />
        </Col>
      </Row>
    </div>
  );
}

export default TypeProductPage;

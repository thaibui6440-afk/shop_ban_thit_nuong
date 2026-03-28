
import { Col } from "antd";
import {
  UserOutlined,
  CaretDownOutlined,
  ShoppingCartOutlined,
} from "@ant-design/icons";

import {
  WrapperHeader,
  WrapperTextHeader,
  WrapperHeaderAccout,
  WrapperTextHeaderSmall,
  BadgeCard,
  WrapperIconCart,
} from "./style";
import ButtonInputSearch from "../ButtonInputSearch/ButtonInputSearch";
function HeaderComponent() {
  return (
    <div
      style={{
        width: "100%",
        display: "flex",
        justifyContent: "center",
        backgroundColor: "var(--primary-color)",
      }}
    >
      <WrapperHeader>
        <Col span={4}>
          <WrapperTextHeader>
            <a href="/">
              <img
                src="https://gogi.com.vn/images/logo/gogi-house.svg"
                alt="logo"
                style={{
                  width: "150px", // Điều chỉnh kích thước logo
                  height: "auto",
                  cursor: "pointer",
                }}
              />
            </a>
          </WrapperTextHeader>
        </Col>
        <Col span={14}>
          <ButtonInputSearch size="large" placeholder="Tìm sản phẩm">
            Tìm kiếm
          </ButtonInputSearch>
        </Col>
        <Col span={6}>
          <WrapperHeaderAccout>
            <UserOutlined
              style={{ fontSize: "30px", marginLeft: "16px" }}
            ></UserOutlined>
            <div>
              <WrapperTextHeaderSmall>
                <div style={{ marginBottom: "2px" }}>Đăng nhập/Đăng ký</div>
              </WrapperTextHeaderSmall>
              <div style={{ display: "flex", alignItems: "center" }}>
                <WrapperTextHeaderSmall>Tài khoản</WrapperTextHeaderSmall>
                <CaretDownOutlined style={{ marginLeft: "4px" }} />
              </div>
            </div>
            <div style={{ display: "flex", alignItems: "center" }}>
              <WrapperIconCart>
                <ShoppingCartOutlined
                  style={{
                    fontSize: "30px",
                    marginRight: "8px",
                    position: "relative",
                  }}
                />
                <BadgeCard>5</BadgeCard>
              </WrapperIconCart>
              <WrapperTextHeaderSmall>Giỏ hàng</WrapperTextHeaderSmall>
            </div>
          </WrapperHeaderAccout>
        </Col>
      </WrapperHeader>
    </div>
  );
}

export default HeaderComponent;

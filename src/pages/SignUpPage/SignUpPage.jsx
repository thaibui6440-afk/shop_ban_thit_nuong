import { Image } from "antd";
import InputFormComponent from "../../components/InputForm/InpurtFormComponent";
import {
  WrapperButtonCustom,
  WrapperContainerLeft,
  WrapperContainerRight,
  WrapperLogin,
  WrapperModel,
  WrapperTextLight,
} from "./style";
import imageLogo from "../../assets/images/logo-login.png";
function SignUpPage() {
  return (
    <WrapperModel>
      <WrapperLogin>
        <WrapperContainerLeft>
          <h1 style={{ marginBottom: "20px" }}>Đăng ký</h1>
          <div>
            <InputFormComponent placeholder="Tài khoản" />
          </div>
          <div>
            <InputFormComponent type="password" placeholder="Mật khẩu" />
          </div>
          <div>
            <InputFormComponent
              type="password"
              placeholder="Xác nhận mật khẩu"
            />
          </div>
          <WrapperButtonCustom
            styleButton={{
              width: "410px",
              margin: "30px 0 10px 0",
              height: "49px",
              background: "var(--primary-color)",
              color: "var(--white-color)",
              fontSize: "2rem",
              fontWeight: 600,
            }}
          >
            Đăng ký
          </WrapperButtonCustom>
          <div style={{ marginTop: "36px" }}>
            <p>
              Bạn đã có tài khoản ?
              <WrapperTextLight style={{ marginLeft: "8px" }} href="">
                Đăng nhập
              </WrapperTextLight>
            </p>
          </div>
        </WrapperContainerLeft>
        <WrapperContainerRight>
          <Image src={imageLogo} preview={false} alt="image-logo"></Image>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              alignItems: "center",
              color: "var(--primary-color)",
            }}
          >
            <h4>Thịt nướng siêu ưu đãi</h4>
            <p>Siêu ưu đãi mỗi ngày</p>
          </div>
        </WrapperContainerRight>
      </WrapperLogin>
    </WrapperModel>
  );
}

export default SignUpPage;

import { SearchOutlined } from "@ant-design/icons";
import InputComponent from "../InputComponent/InputComponent";
import ButtonComponent from "../ButtonComponent/ButtonComponent";
function ButtonInputSearch(props) {
  const {
    size,
    placeholder,
    children,
    type,
    textButton,
    backgroundColorInput = "#fff",
    backgroundColorButton = "rgb(207, 204, 207)",
    border = "none",
    borderRadius = "0px", // Nên có đơn vị px
    colorButton = "#0b090a",
  } = props;

  return (
    <div
      style={{
        display: "flex",
        backgroundColor: backgroundColorInput,
        borderRadius: borderRadius,
      }}
    >
      <InputComponent
        size={size}
        placeholder={placeholder}
        // Truyền thẳng style xuống
        style={{
          backgroundColor: backgroundColorInput,
          borderRadius: "0px", // Để 0px vì ta sẽ bo ở cái div bao ngoài
          border: border,
        }}
      />
      <ButtonComponent
        type={type}
        size={size}
        textButton={textButton}
        styleTextButton={{ colorButton }}
        icon={<SearchOutlined style={{ color: colorButton }} />}
        styleButton={{
          borderRadius: "0px", // Để 0px để dính liền với Input
          border: border,
          backgroundColor: backgroundColorButton,
          color: colorButton,
          outline: "none",
        }}
      >
        {children}
      </ButtonComponent>
    </div>
  );
}

export default ButtonInputSearch;

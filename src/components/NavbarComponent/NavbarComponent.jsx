import { Checkbox, Rate } from "antd";
import {
  WrapperItemPrice,
  WrapperLabel,
  WrapperLinkValue,
  WrapperListContent,
  WrapperNav,
  WrapperTextValue,
} from "./style";

function NavbarComponent() {
  const renderContent = (type, options) => {
    switch (type) {
      case "text":
        return options.map((option, index) => (
          <WrapperTextValue key={index}>
            <WrapperLinkValue href="/">{option}</WrapperLinkValue>
          </WrapperTextValue>
        ));

      case "checkbox":
        // Trả về một mảng các thẻ <li>, mỗi li chứa 1 Checkbox
        return options.map((option) => (
          <WrapperTextValue key={option.value}>
            <Checkbox
              // Đổi 'value' thành 'data-value' hoặc đơn giản là bỏ nó đi nếu không dùng tới
              data-value={option.value}
            >
              {option.label}
            </Checkbox>
          </WrapperTextValue>
        ));
      case "star":
        // Trả về một mảng các thẻ <li>, mỗi li chứa 1 Checkbox
        return options.map((option) => (
          <WrapperTextValue key={option}>
            <Rate
              style={{ fontSize: "1.2rem" }}
              disabled
              defaultValue={option}
            />
            <span style={{ marginLeft: "10px" }}>từ {option} sao </span>
          </WrapperTextValue>
        ));
      case "price":
        // Trả về một mảng các thẻ <li>, mỗi li chứa 1 Checkbox
        return options.map((option) => (
          <WrapperTextValue key={option}>
            <WrapperItemPrice href="/">{option}</WrapperItemPrice>
          </WrapperTextValue>
        ));
      default:
        return null;
    }
  };
  return (
    <WrapperNav>
      <WrapperLabel>Label</WrapperLabel>
      <WrapperListContent>
        {renderContent("text", ["Bò", "Heo", "Hải Sản"])}
        {renderContent("checkbox", [
          {
            value: "a",
            label: "A",
          },
          {
            value: "b",
            label: "B",
          },
          {
            value: "c",
            label: "C",
          },
        ])}
        {renderContent("star", [3, 4, 5])}
        {renderContent("price", [
          "Dưới 40.000",
          "40000->120.000",
          "120.000->400.000",
        ])}
      </WrapperListContent>
    </WrapperNav>
  );
}

export default NavbarComponent;

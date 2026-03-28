import { StarFilled } from "@ant-design/icons";
import {
  StyleNameProduct,
  WrapperCardStyle,
  WrapperDiscountText,
  WrapperInstallment,
  WrapperPriceText,
  WrapperReportText,
  WrapperStyleTextSell,
} from "./Style";
function CardComponent() {
  return (
    <WrapperCardStyle
      hoverable
      cover={
        <img
          draggable={false}
          alt="example"
          src="https://brand-pcms.ggg.systems/media/catalog/product/cache/fccf9bc1c56510f6f2e84ded9c30a375/6/0/60028275_combodesuonsuonbo_alc_1.jpg"
        />
      }
    >
      <WrapperInstallment>Giảm 10%</WrapperInstallment>
      <StyleNameProduct>Dẻ sườn Hoàng đế & Sườn Đế vương</StyleNameProduct>
      <WrapperReportText>
        <span>
          <span>4.96</span>
          <StarFilled
            style={{ fontSize: "12px", color: "var(--star-color)" }}
          />
        </span>

        <WrapperStyleTextSell>Đã bán 1000+</WrapperStyleTextSell>
      </WrapperReportText>
      <WrapperPriceText>
        650.000đ <WrapperDiscountText>-24%</WrapperDiscountText>
      </WrapperPriceText>
    </WrapperCardStyle>
  );
}

export default CardComponent;

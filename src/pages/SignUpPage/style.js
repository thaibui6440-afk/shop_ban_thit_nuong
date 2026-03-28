import styled from "styled-components";
import ButtonComponent from "../../components/ButtonComponent/ButtonComponent";

export const WrapperLogin = styled.div`
  width: 800px;
  display: flex;
  height: 445px;
  border-radius: 6px;
  background-color: var(--white-color);
  color: var(--text-color);
`;
export const WrapperModel = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  height: 100vh;
  background: rgba(0, 0, 0, 0.53);
`;

export const WrapperContainerLeft = styled.div`
  padding: 40px 45px 24px;
`;

export const WrapperContainerRight = styled.div`
  display: flex;
  width: 100%;
  flex-direction: column;
  justify-content: center;
  background: rgb(222, 235, 255);
`;
export const WrapperButtonCustom = styled(ButtonComponent)`
  &:hover {
    /* Ép các thuộc tính giữ nguyên như lúc bình thường */
    background: var(--primary-color) !important;
    color: var(--white-color) !important;
    border-color: var(--primary-color) !important;
  }
`;

export const WrapperTextLight = styled.a`
  color: var(--primary-color);
  text-decoration: none;
`;

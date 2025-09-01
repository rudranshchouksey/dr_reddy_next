import React, { useState, useEffect } from "react";
import styled from "styled-components";
import { FiChevronDown, FiChevronUp } from "react-icons/fi";

interface DropdownProps {
  data: string[];
  placeholder: string;
  id: string;
  selectedValue: string;
  onChangeValue: (value: string) => void;
  bgColor?: string;
  borderColor?: string;
  mouseEventRef?: React.RefObject<HTMLDivElement>;
}

interface StyledProps {
  backgroundColor?: string;
  borderColor?: string;
  activeBool?: boolean;
  isSelectedValue?: boolean;
  selected?: boolean;
}


const DropDownHeader = styled.div<StyledProps>`
  width: 100%;
  max-width: 100%;
  min-height: 50px;
  max-height: 58px;
  margin: 0 auto;
  background-color: ${(props) => props.backgroundColor};
  padding: 5px 10px !important;
  font-weight: 500;
  border: ${(props) => (props.activeBool ? '1px solid #5225B5' : `1px solid ${props.borderColor}`)};
  border-radius: 5px;
  color: #000;
  display: flex;
  align-items: center;
  overflow: hidden;
  cursor: pointer;
  &:hover {
    border: 1px solid #5225B5;
  }
`;

const Label = styled.label<StyledProps>`
  font-size: ${(props) => (props.isSelectedValue ? "12px !important" : "16px !important")};
  color: ${(props) => (props.isSelectedValue ? "#909090" : "#000")};
  font-weight: 400 !important;
  font-family: Drlcircular;
  text-align: left;
  letter-spacing: 0px;
  margin: 0 !important;
  padding: 0 !important;
  margin-bottom: 10px;
  margin-top: 5px;
  user-select: none;
`;

const Value = styled.p`
  font-size: 18px !important;
  line-height: 20px !important;
  color: #000;
  font-weight: 400;
  font-family: Drlcircular;
  text-align: left;
  letter-spacing: 0px;
  margin: 0 !important;
  padding: 0 !important;
  text-overflow: ellipsis;
  white-space: nowrap;
  overflow: hidden;
  user-select: none;
`;

const DropDownListContainer = styled.div<StyledProps>`
  position: absolute;
  z-index: 100;
  width: 100%;
  top: ${(props) => (props.isSelectedValue ? "58px" : "50px")};
  border-radius: 4px;
  border-collapse: separate;
`;

const DropDownListSection = styled.div`
  padding: 8px 12px;
  background: #ededed;
  border: 1px solid #d9d9d9;
`;

const DropDownList = styled.ul`
  padding: 0 !important;
  margin: 0 !important;
  box-sizing: border-box;
  color: #000;
  font-size: 1.3rem;
  font-weight: 500;
  max-height: 200px;
  overflow: auto;
`;

const ListItemFixed = styled.li<StyledProps>`
  list-style: none;
  border-radius: 5px;
  padding: 10px 20px;
  font-family: Drlcircular;
  font-size: 16px !important;
  font-weight: 400 !important;
  line-height: 22px !important;
  background-color: ${(props) => (props.selected ? '#5225B5' : '#EDEDED')};
  color: ${(props) => (props.selected ? '#fff' : '#000')};
  &:hover {
    background-color: ${(props) => (props.selected ? '#5225B5' : 'rgba(150, 150, 150, 0.15)')};
  }
  user-select: none;
`;

const ListItem = styled.li<StyledProps>`
  list-style: none;
  display: flex;
  border-radius: 5px;
  padding: 10px 20px;
  font-family: Drlcircular;
  font-size: 16px !important;
  font-weight: 400 !important;
  line-height: 22px !important;
  flex: 1;
  flex-direction: row;
  background-color: ${(props) => (props.selected ? '#5225B5' : '#EDEDED')};
  color: ${(props) => (props.selected ? '#fff' : '#000')};
  &:hover {
    background-color: ${(props) => (props.selected ? '#5225B5' : 'rgba(150, 150, 150, 0.15)')};
  }
  user-select: none;
`;

const Cdropdown: React.FC<DropdownProps> = ({
  data,
  placeholder,
  id,
  selectedValue,
  onChangeValue,
  bgColor,
  borderColor,
}) => {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const dropdown = document.getElementById("cdropdown" + id);
      const list = document.getElementById("cdropdown-list" + id);
      if (isOpen && dropdown && list && !dropdown.contains(event.target as Node) && !list.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [isOpen, id]);

  return (
    <>
      <DropDownHeader
        id={"cdropdown" + id}
        onClick={() => setIsOpen(!isOpen)}
        activeBool={isOpen}
        borderColor={borderColor || "#707070"}
        backgroundColor={bgColor || "#fff"}
      >
        <span style={{ width: "90%" }}>
          <Label isSelectedValue={!!selectedValue}>{placeholder}</Label>
          <Value>{selectedValue}</Value>
        </span>
        {isOpen ? <FiChevronUp size={25} color="#5225B5" /> : <FiChevronDown size={25} color="#5225B5" />}
      </DropDownHeader>
      {isOpen && (
        <DropDownListContainer
          isSelectedValue={!!selectedValue}
          id={"cdropdown-list" + id}
        >
          <DropDownListSection>
            <ListItemFixed
              selected={!selectedValue}
              key="default"
              onClick={() => {
                onChangeValue("");
                setIsOpen(false);
              }}
            >
              <img
                loading="lazy"
                src="/images/tick-fff.svg"
                style={{ marginRight: "15px", height: "15px", width: "21px", opacity: !selectedValue ? 1 : 0 }}
              />
              {placeholder}
            </ListItemFixed>
            <DropDownList>
              {data.map((option, idx) => (
                <ListItem
                  key={idx}
                  selected={option === selectedValue}
                  onClick={() => {
                    onChangeValue(option);
                    setIsOpen(false);
                  }}
                >
                  <img
                    loading="lazy"
                    src="/images/tick-fff.svg"
                    style={{ marginRight: "15px", height: "15px", width: "21px", opacity: option === selectedValue ? 1 : 0 }}
                  />
                  <div style={{ flex: 1 }}>{option}</div>
                </ListItem>
              ))}
            </DropDownList>
          </DropDownListSection>
        </DropDownListContainer>
      )}
    </>
  );
};

export default Cdropdown;
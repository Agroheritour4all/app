import { NavLink } from "react-router";
import { useTranslation } from 'react-i18next';
import "./Nav.css";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import i18next from 'i18next';
import { useContext, useState, type ReactNode } from "react";
import { Context } from "../App";

type Selections = { label: ReactNode, value: string }[];

function SelectGuide() {

  const guides = i18next.t('guides', { returnObjects: true }) as Selections;
  const [selectedOption, setSelectedOption] = useState('rapsani');
  const { dispatch } = useContext(Context);

  return (
    <Select
      items={guides}
      value={selectedOption}
      onValueChange={(value) => {
        if (value) {
          dispatch({ type: "SELECTED_GUIDE", value });
          setSelectedOption(value);
        }
      }}>
      <SelectTrigger className="max-w-48 font-bold data-placeholder:text-foreground bg-white">
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        <SelectGroup>
          {/* <SelectLabel>{guides[0].label}</SelectLabel> */}
          {guides.map((item) => (
            <SelectItem key={item.value} value={item.value}>
              {item.label}
            </SelectItem>
          ))}
        </SelectGroup>
      </SelectContent>
    </Select>
  )
}

export default function Nav() {

  const { t } = useTranslation();

  const isMenuItemActive = ({ isActive }) => isActive ? "active" : "";

  return (
    <nav id="navigation" className="">

      <div className="flex gap-2">
        <NavLink
          to="/"
          className={isMenuItemActive}
        >
          <button className="btn-white-sm">{t('home')}</button>
        </NavLink>

        <NavLink
          to="/about"
          className={isMenuItemActive}
        >
          <button className="btn-white-sm">{t('about')}</button>
        </NavLink>
      </div>

      <SelectGuide />

    </nav>
  )

}
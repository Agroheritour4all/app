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
import type { ReactNode } from "react";

type Selections = { label: ReactNode, value: string | null }[];

function SelectGuide() {

  const guides = i18next.t('guides', { returnObjects: true }) as Selections;

  return (
    <Select items={guides}>
      <SelectTrigger className="w-full max-w-48">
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

      <NavLink
        to="/"
        className={isMenuItemActive}
      >
        <button className="btn-white-sm">{t('home')}</button>
      </NavLink>

      <SelectGuide />

      <NavLink
        to="/about"
        className={isMenuItemActive}
      >
        <button className="btn-white-sm">{t('about')}</button>
      </NavLink>

    </nav>
  )

}
// ** Vertical Menu Components
import VerticalNavMenuLink from "./VerticalNavMenuLink";
import VerticalNavMenuGroup from "./VerticalNavMenuGroup";
import VerticalNavMenuSectionHeader from "./VerticalNavMenuSectionHeader";

// ** Utils
import { resolveVerticalNavMenuItemComponent as resolveNavItemComponent } from "@layouts/utils";
import { useSelector } from "react-redux";

const filterNavItems = (items, roles) => {
  return items
    .map((item) => {
      if (item.children) {
        return {
          ...item,
          children: filterNavItems(item.children, roles),
        };
      }

      return item;
    })
    .filter((item) => {
      if (item.children) {
        return item.children.length > 0;
      }

      const allowedRoles = item.allowedRoles ?? ["admin", "superadmin"];

      return roles.some((role) => allowedRoles.includes(role));
    });
};

const VerticalMenuNavItems = (props) => {
  // ** Components Object
  const Components = {
    VerticalNavMenuLink,
    VerticalNavMenuGroup,
    VerticalNavMenuSectionHeader,
  };

  const roles = useSelector((state) => state.auth.roles);
  const filteredItems = filterNavItems(props.items, roles);

  // ** Render Nav Menu Items
  const RenderNavItems = filteredItems.map((item, index) => {
    const TagName = Components[resolveNavItemComponent(item)];
    if (item.children) {
      return <TagName item={item} index={index} key={item.id} {...props} />;
    }
    return <TagName key={item.id || item.header} item={item} {...props} />;
  });

  return RenderNavItems;
};

export default VerticalMenuNavItems;

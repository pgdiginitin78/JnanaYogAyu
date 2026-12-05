const navbarMenu = [
  {
    label: "Home",
  },
  {
    label: "Wellness Movement",
  },
  {
    label: "Healers",
  },
  {
    label: "Offerings & Solutions",
    subMenu: [
      {
        label: "Digital Solutions",
      },
      {
        label: "Consultancy Solutions",
      },
    ],
  },
  {
    label: "Jnana Gurukul",
  },
  {
    label: "Activities",
  },
  {
    label: "E-Shop",
  },
  {
    label: "About",
  },
  {
    label: "Membership",
  },
];

function toSlug(label) {
  return label
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function attachPaths(items, basePath = "/v4", isTopLevel = true) {
  return items.map((item) => {
    const slug = toSlug(item.label);
    const path = isTopLevel && slug === "home" ? "/v4" : `${basePath}/${slug}`;

    return {
      ...item,
      slug,
      path,
      subMenu: item.subMenu
        ? attachPaths(item.subMenu, path, false)
        : undefined,
    };
  });
}

export const navbarMenuWithPaths = attachPaths(navbarMenu);

export function flattenNavbarRoutes(items = navbarMenuWithPaths) {
  const routes = [];
  for (const item of items) {
    routes.push({
      label: item.label,
      path: item.path,
    });
    if (item.subMenu) {
      routes.push(...flattenNavbarRoutes(item.subMenu));
    }
  }
  return routes;
}

export function getMegaMenuSections(menuItem) {
  const directItems = (menuItem.subMenu || []).filter(
    (sub) => !sub.subMenu?.length,
  );
  const nestedGroups = (menuItem.subMenu || []).filter((sub) =>
    Boolean(sub.subMenu?.length),
  );

  const sections = [];
  if (directItems.length > 0) {
    sections.push({
      title: menuItem.label,
      path: menuItem.path,
      items: directItems,
      highlighted: false,
    });
  }

  for (const group of nestedGroups) {
    sections.push({
      title: group.label,
      path: group.path,
      items: group.subMenu,
      highlighted: true,
    });
  }

  return sections;
}

export { navbarMenu };
export default navbarMenu;

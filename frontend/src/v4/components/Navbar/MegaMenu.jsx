import { useState, useEffect, useCallback, useMemo } from "react";
import { Link, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, ArrowUpRight, ChevronDown, Menu, X } from "lucide-react";

const VIEWPORT_SPRING = {
  type: "spring",
  stiffness: 380,
  damping: 32,
  mass: 0.75,
};

function MegaMenu({
  navItems = [],
  logoSrc,
  logoAlt = "JnanaYogAyu",
  logoPath = "/v4",
  getSubMenuSections,
  getIcon,
  getMeta,
  renderRightActions,
  renderMobileActions,
}) {
  const [activeHover, setActiveHover] = useState(null);
  const [hoveredPreview, setHoveredPreview] = useState(null);
  const [closePending, setClosePending] = useState(false);
  const [mobileRouteKey, setMobileRouteKey] = useState(null);
  const [mobileExpandedTop, setMobileExpandedTop] = useState(null);
  const [mobileExpandedNested, setMobileExpandedNested] = useState(null);
  const [scrolled, setScrolled] = useState(() =>
    typeof window !== "undefined" ? window.scrollY > 20 : false,
  );

  const location = useLocation();
  const currentRouteKey = `${location.pathname}${location.search}${location.hash}`;
  const isOpen = mobileRouteKey === currentRouteKey;
  const activeMenuPath =
    activeHover?.routeKey === currentRouteKey ? activeHover.path : null;

  const activeNavItem = useMemo(
    () =>
      navItems.find(
        (item) => item.path === activeMenuPath && Boolean(item.subMenu?.length),
      ) || null,
    [navItems, activeMenuPath],
  );

  const activeSections = useMemo(
    () => (activeNavItem ? getSubMenuSections(activeNavItem) : []),
    [activeNavItem, getSubMenuSections],
  );

  const cancelPendingClose = useCallback(() => {
    setClosePending(false);
  }, []);

  const scheduleClose = useCallback(() => {
    setClosePending(true);
  }, []);

  const closeAll = useCallback(() => {
    setClosePending(false);
    setActiveHover(null);
    setHoveredPreview(null);
    setMobileRouteKey(null);
  }, []);

  useEffect(() => {
    if (!closePending) return undefined;
    const timer = setTimeout(() => {
      setActiveHover(null);
      setHoveredPreview(null);
      setClosePending(false);
    }, 110);
    return () => clearTimeout(timer);
  }, [closePending]);

  useEffect(() => {
    const onScroll = () => {
      const next = window.scrollY > 20;
      setScrolled((prev) => (prev !== next ? next : prev));
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!isOpen) return undefined;
    const html = document.documentElement;
    const body = document.body;
    html.classList.add("overflow-hidden");
    body.classList.add("overflow-hidden");

    const onKeyDown = (event) => {
      if (event.key === "Escape") {
        closeAll();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      html.classList.remove("overflow-hidden");
      body.classList.remove("overflow-hidden");
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [isOpen, closeAll]);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1280px)");
    const onChange = (event) => {
      if (event.matches) setMobileRouteKey(null);
    };
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  const isPathActive = useCallback(
    (targetPath) => {
      const normalizedRoot = logoPath.toLowerCase().replace(/\/+$/, "") || "/v4";
      const current =
        location.pathname.toLowerCase().replace(/\/+$/, "") || normalizedRoot;
      const normalized = targetPath.toLowerCase().replace(/\/+$/, "");
      if (normalized === normalizedRoot) return current === normalizedRoot;
      return current === normalized || current.startsWith(`${normalized}/`);
    },
    [location.pathname, logoPath],
  );

  const handleTriggerHover = (item) => {
    cancelPendingClose();
    if (item.subMenu?.length) {
      setActiveHover({ routeKey: currentRouteKey, path: item.path });
      setHoveredPreview(null);
    } else {
      scheduleClose();
    }
  };

  const spotlightTarget =
    activeNavItem &&
    hoveredPreview &&
    hoveredPreview.parentPath === activeNavItem.path
      ? hoveredPreview.item
      : activeNavItem;
  const spotlightMeta = spotlightTarget ? getMeta(spotlightTarget.label) : null;
  const primarySection = activeSections.find((sec) => !sec.highlighted);
  const nestedSections = activeSections.filter((sec) => sec.highlighted);
  const hasNestedPanel = nestedSections.length > 0;
  const directItems = primarySection?.items || [];

  return (
    <header
      onMouseLeave={scheduleClose}
      onMouseEnter={cancelPendingClose}
      className={`fixed top-0 left-0 right-0 z-50 w-full border-b transition-all duration-300 ${
        isOpen
          ? "border-[#0f3d26]/15 bg-white shadow-sm"
          : scrolled
            ? "border-[#C9A45C]/40 bg-white/95 backdrop-blur-xl shadow-md"
            : "border-[#EDE5D5] bg-white/95 backdrop-blur-md shadow-sm"
      }`}
    >
      <div className="relative mx-auto flex h-16 sm:h-[72px] w-full items-center justify-between gap-2 px-4 sm:px-6 lg:px-8 2xl:px-14">
        <Link
          to={logoPath}
          onClick={closeAll}
          className="shrink-0 flex items-center"
        >
          <img
            src={logoSrc}
            alt={logoAlt}
            className="h-9 sm:h-10 lg:h-16 w-auto object-contain"
          />
        </Link>

        <nav
          aria-label="Primary navigation"
          className="hidden xl:flex xl:items-center xl:gap-x-0.5 2xl:gap-x-1"
        >
          {navItems.map((item) => {
            const hasSubMenu = Boolean(item.subMenu?.length);
            const isMenuOpen = activeMenuPath === item.path;
            const isCurrent = isPathActive(item.path);
            const showPill = isMenuOpen || (!activeMenuPath && isCurrent);

            return (
              <div
                key={item.path}
                className="relative"
                onMouseEnter={() => handleTriggerHover(item)}
              >
                <Link
                  to={item.path}
                  onClick={closeAll}
                  onFocus={() => handleTriggerHover(item)}
                  aria-current={isCurrent ? "page" : undefined}
                  aria-expanded={hasSubMenu ? isMenuOpen : undefined}
                  className={`relative z-10 flex items-center gap-x-1 rounded-full px-3 2xl:px-3.5 py-2 text-[11px] 2xl:text-xs font-semibold whitespace-nowrap transition-colors ${
                    isMenuOpen || isCurrent
                      ? "text-[#0f3d26]"
                      : "text-[#0f3d26]/75 hover:text-[#0f3d26]"
                  }`}
                >
                  {showPill && (
                    <motion.span
                      layoutId="v4-nav-active-pill"
                      transition={VIEWPORT_SPRING}
                      className={`absolute inset-0 -z-10 rounded-full border ${
                        isMenuOpen
                          ? "border-[#C9A45C]/55 bg-gradient-to-r from-[#e6efea] to-[#F7F1E3] shadow-sm"
                          : "border-[#0f3d26]/10 bg-[#e6efea]"
                      }`}
                    />
                  )}
                  <span>{item.label}</span>
                  {hasSubMenu && (
                    <ChevronDown
                      className={`h-3.5 w-3.5 transition-transform duration-200 ${
                        isMenuOpen
                          ? "rotate-180 text-[#8b6534]"
                          : "text-[#0f3d26]/55"
                      }`}
                    />
                  )}
                </Link>
              </div>
            );
          })}
        </nav>

        <div className="flex items-center gap-2 shrink-0">
          <div className="hidden sm:flex items-center gap-2">
            {renderRightActions && renderRightActions(closeAll)}
          </div>

          <button
            type="button"
            onClick={() =>
              setMobileRouteKey((prev) =>
                prev === currentRouteKey ? null : currentRouteKey,
              )
            }
            aria-label={isOpen ? "Close menu" : "Open menu"}
            aria-expanded={isOpen}
            className="xl:hidden inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#0f3d26]/15 bg-[#FBF8F1] text-[#0f3d26] hover:border-[#C9A45C]"
          >
            {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        <AnimatePresence>
          {activeNavItem && (
            <motion.div
              key="v4-bento-viewport"
              initial={{ opacity: 0, y: 12, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 8, scale: 0.98 }}
              transition={{ duration: 0.2, ease: "easeOut" }}
              onMouseEnter={cancelPendingClose}
              className="hidden xl:block absolute inset-x-0 top-full mx-auto pt-3 w-[min(980px,calc(100vw-3rem))] z-50"
            >
              <motion.div
                layout
                transition={VIEWPORT_SPRING}
                className="overflow-hidden rounded-lg border border-[#C9A45C]/45 bg-[#FFFDF9] shadow-[0_32px_90px_rgba(7,30,20,0.28)] ring-1 ring-[#0f3d26]/10 max-h-[calc(100vh-5.5rem)] overflow-y-auto"
              >
                <div className="h-1 w-full bg-gradient-to-r from-[#0f3d26] via-[#C9A45C] to-[#0f3d26]" />

                <div className="flex items-center justify-between border-b border-[#0f3d26]/10 bg-gradient-to-r from-[#FBF8F1] via-[#FFFDF9] to-[#F7F0E2] px-6 py-3.5">
                  <div className="flex items-center gap-3">
                    <h3 className="font-serif text-base font-bold text-[#0f3d26]">
                      {activeNavItem.label}
                    </h3>
                  </div>
                </div>

                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeNavItem.path}
                    initial={{ opacity: 0, x: 10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -10 }}
                    transition={{ duration: 0.16, ease: "easeOut" }}
                    className="grid grid-cols-12 gap-4 p-5"
                  >
                    {hasNestedPanel ? (
                      <>
                        <div className="col-span-4 flex flex-col gap-2">
                          {directItems.map((subItem) => {
                            const IconComp = getIcon(subItem.label);
                            const meta = getMeta(subItem.label);
                            const subActive = isPathActive(subItem.path);
                            const isHovered =
                              hoveredPreview?.item?.path === subItem.path;

                            return (
                              <Link
                                key={subItem.path}
                                to={subItem.path}
                                onClick={closeAll}
                                onMouseEnter={() =>
                                  setHoveredPreview({
                                    parentPath: activeNavItem.path,
                                    item: subItem,
                                  })
                                }
                                className={`group relative overflow-hidden flex items-start gap-3 rounded-lg border p-3 transition-all ${
                                  subActive || isHovered
                                    ? "border-[#C9A45C]/75 bg-white shadow-sm"
                                    : "border-[#0f3d26]/10 bg-[#FBF8F1] hover:bg-white hover:border-[#C9A45C]/50"
                                }`}
                              >
                                <div
                                  className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg transition-all ${
                                    subActive || isHovered
                                      ? "bg-gradient-to-br from-[#0f3d26] to-[#1a5c3a] text-[#C9A45C] shadow-sm"
                                      : "bg-white border border-[#EDE5D5] text-[#0f3d26] group-hover:bg-[#0f3d26] group-hover:text-[#C9A45C]"
                                  }`}
                                >
                                  <IconComp className="h-4 w-4" />
                                </div>
                                <div className="min-w-0 flex-1">
                                  <div className="flex items-center justify-between gap-1">
                                    <span className="font-serif text-sm font-bold text-[#0f3d26] truncate">
                                      {subItem.label}
                                    </span>
                                    <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-[#8b6534] opacity-0 -translate-x-1 translate-y-1 group-hover:opacity-100 group-hover:translate-x-0 group-hover:translate-y-0 transition-all" />
                                  </div>
                                  <p className="mt-0.5 text-[11px] leading-snug text-[#0f3d26]/65 line-clamp-2">
                                    {meta.description}
                                  </p>
                                </div>
                              </Link>
                            );
                          })}
                        </div>

                        <div className="col-span-4 flex flex-col gap-3">
                          {nestedSections.map((group) => {
                            const GroupIcon = getIcon(group.title);
                            return (
                              <div
                                key={group.path}
                                className="flex h-full flex-col justify-between rounded-lg border border-[#C9A45C]/35 bg-gradient-to-br from-[#0f3d26] via-[#0b2f1d] to-[#071E14] p-4 text-[#FAF5E8] shadow-md"
                              >
                                <div>
                                  <Link
                                    to={group.path}
                                    onClick={closeAll}
                                    onMouseEnter={() =>
                                      setHoveredPreview({
                                        parentPath: activeNavItem.path,
                                        item: {
                                          label: group.title,
                                          path: group.path,
                                        },
                                      })
                                    }
                                    className="group mb-3 flex items-center justify-between rounded-lg border border-white/10 bg-white/[0.06] px-3 py-2.5 hover:border-[#C9A45C]/50 hover:bg-white/[0.1] transition-all"
                                  >
                                    <div className="flex items-center gap-2.5">
                                      <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#C9A45C] text-[#071E14]">
                                        <GroupIcon className="h-4 w-4" />
                                      </span>
                                      <div>
                                        <span className="block font-serif text-sm font-bold text-white">
                                          {group.title}
                                        </span>
                                        <span className="block text-[10px] uppercase tracking-[0.14em] text-[#E7D7B5]">
                                          Studio Suite
                                        </span>
                                      </div>
                                    </div>
                                    <ArrowUpRight className="h-4 w-4 text-[#C9A45C] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                                  </Link>

                                  <div className="space-y-2">
                                    {group.items.map((nested) => {
                                      const NestedIcon = getIcon(nested.label);
                                      const nestedMeta = getMeta(nested.label);
                                      const nestedActive = isPathActive(
                                        nested.path,
                                      );
                                      const nestedHovered =
                                        hoveredPreview?.item?.path ===
                                        nested.path;

                                      return (
                                        <Link
                                          key={nested.path}
                                          to={nested.path}
                                          onClick={closeAll}
                                          onMouseEnter={() =>
                                            setHoveredPreview({
                                              parentPath: activeNavItem.path,
                                              item: nested,
                                            })
                                          }
                                          className={`group flex items-center justify-between gap-2.5 rounded-lg border px-3 py-2.5 transition-all ${
                                            nestedActive || nestedHovered
                                              ? "border-[#C9A45C]/65 bg-white/15"
                                              : "border-white/10 bg-white/[0.04] hover:border-[#C9A45C]/45 hover:bg-white/[0.1]"
                                          }`}
                                        >
                                          <div className="flex items-center gap-2.5 min-w-0">
                                            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white/10 text-[#C9A45C] group-hover:bg-[#C9A45C] group-hover:text-[#071E14] transition-colors">
                                              <NestedIcon className="h-3.5 w-3.5" />
                                            </span>
                                            <div className="min-w-0">
                                              <span className="block font-serif text-xs font-bold text-[#FAF5E8] truncate">
                                                {nested.label}
                                              </span>
                                              <span className="block text-[10px] text-[#FAF5E8]/60 truncate">
                                                {nestedMeta.badge}
                                              </span>
                                            </div>
                                          </div>
                                          <ArrowRight className="h-3.5 w-3.5 shrink-0 text-[#C9A45C] opacity-60 group-hover:opacity-100 group-hover:translate-x-0.5 transition-all" />
                                        </Link>
                                      );
                                    })}
                                  </div>
                                </div>
                              </div>
                            );
                          })}
                        </div>
                      </>
                    ) : (
                      <div className="col-span-8">
                        <div className="grid grid-cols-2 gap-3 h-full">
                          {directItems.map((subItem, index) => {
                            const IconComp = getIcon(subItem.label);
                            const meta = getMeta(subItem.label);
                            const subActive = isPathActive(subItem.path);
                            const isHovered =
                              hoveredPreview?.item?.path === subItem.path;
                            const isFeaturedWide =
                              directItems.length % 2 === 1 && index === 0;

                            return (
                              <Link
                                key={subItem.path}
                                to={subItem.path}
                                onClick={closeAll}
                                onMouseEnter={() =>
                                  setHoveredPreview({
                                    parentPath: activeNavItem.path,
                                    item: subItem,
                                  })
                                }
                                className={`group relative overflow-hidden flex flex-col justify-between rounded-lg border p-4 transition-all ${
                                  isFeaturedWide ? "col-span-2" : "col-span-1"
                                } ${
                                  subActive || isHovered
                                    ? "border-[#C9A45C] bg-white shadow-[0_12px_30px_rgba(15,61,38,0.09)]"
                                    : "border-[#0f3d26]/10 bg-gradient-to-br from-[#FBF8F1] to-white hover:border-[#C9A45C]/70 hover:shadow-md"
                                }`}
                              >
                                {isHovered && (
                                  <motion.span
                                    layoutId="v4-bento-hover-bg"
                                    transition={VIEWPORT_SPRING}
                                    className="pointer-events-none absolute inset-0 rounded-lg bg-gradient-to-br from-[#e6efea]/65 via-white to-[#F7F0E2]/70"
                                  />
                                )}
                                <div className="relative z-10 flex items-start justify-between gap-3">
                                  <div className="flex items-center gap-2.5">
                                    <div
                                      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg transition-all ${
                                        subActive || isHovered
                                          ? "bg-gradient-to-br from-[#0f3d26] to-[#1a5c3a] text-[#C9A45C] shadow-sm"
                                          : "border border-[#EDE5D5] bg-white text-[#0f3d26] group-hover:bg-[#0f3d26] group-hover:text-[#C9A45C]"
                                      }`}
                                    >
                                      <IconComp className="h-[18px] w-[18px]" />
                                    </div>
                                  </div>

                                  <span className="flex h-7 w-7 items-center justify-center rounded-full border border-[#0f3d26]/10 bg-white text-[#8b6534] opacity-70 group-hover:border-[#C9A45C] group-hover:bg-[#0f3d26] group-hover:text-[#C9A45C] group-hover:opacity-100 transition-all">
                                    <ArrowUpRight className="h-3.5 w-3.5" />
                                  </span>
                                </div>

                                <div className="relative z-10 mt-4">
                                  <h4 className="font-serif text-[15px] font-bold text-[#0f3d26] group-hover:text-[#8b6534] transition-colors">
                                    {subItem.label}
                                  </h4>
                                  <p className="mt-1 font-sans text-xs leading-relaxed text-[#0f3d26]/65 line-clamp-2">
                                    {meta.description}
                                  </p>
                                </div>
                              </Link>
                            );
                          })}
                        </div>
                      </div>
                    )}

                    {spotlightTarget && spotlightMeta && (
                      <div className="col-span-4">
                        <Link
                          to={spotlightTarget.path}
                          onClick={closeAll}
                          className="group relative flex h-full min-h-[270px] flex-col justify-between overflow-hidden rounded-lg border border-[#C9A45C]/40 bg-[#071E14] p-4 text-[#FAF5E8] shadow-lg"
                        >
                          <AnimatePresence mode="wait">
                            <motion.img
                              key={spotlightMeta.image}
                              src={spotlightMeta.image}
                              alt={spotlightTarget.label}
                              initial={{ opacity: 0.3, scale: 1.06 }}
                              animate={{ opacity: 1, scale: 1 }}
                              exit={{ opacity: 0.2 }}
                              transition={{ duration: 0.35, ease: "easeOut" }}
                              className="absolute inset-0 h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                            />
                          </AnimatePresence>

                          <div
                            aria-hidden="true"
                            className="absolute inset-0 bg-gradient-to-t from-[#071E14] via-[#071E14]/70 to-[#071E14]/25"
                          />

                          <div className="relative z-10 mt-auto pt-12">
                            <h4 className="mt-1 font-serif text-lg font-bold leading-snug text-white">
                              {spotlightTarget.label}
                            </h4>
                            <p className="mt-1.5 font-sans text-xs leading-relaxed text-[#FAF5E8]/80 line-clamp-3">
                              {spotlightMeta.description}
                            </p>
                          </div>
                        </Link>
                      </div>
                    )}
                  </motion.div>
                </AnimatePresence>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="xl:hidden max-h-[calc(100vh-4.5rem)] overflow-y-auto border-b border-[#EDE5D5] bg-[#FFFDF9] px-4 sm:px-6 pt-3 pb-6 shadow-xl"
          >
            <div className="space-y-2">
              {navItems.map((item) => {
                const hasSubMenu = Boolean(item.subMenu?.length);
                const expanded = mobileExpandedTop === item.path;

                return (
                  <div
                    key={item.path}
                    className="rounded-lg border border-[#EDE5D5] bg-[#FBF8F1]/75 overflow-hidden"
                  >
                    <div className="flex items-center justify-between px-4 py-3">
                      <Link
                        to={item.path}
                        onClick={closeAll}
                        className="flex-1 font-serif text-base font-bold text-[#0f3d26]"
                      >
                        {item.label}
                      </Link>
                      {hasSubMenu && (
                        <button
                          type="button"
                          onClick={() =>
                            setMobileExpandedTop(expanded ? null : item.path)
                          }
                          aria-label={`Toggle ${item.label}`}
                          className="p-2 rounded-full text-[#0f3d26] hover:bg-white"
                        >
                          <ChevronDown
                            className={`h-4 w-4 transition-transform ${
                              expanded ? "rotate-180" : ""
                            }`}
                          />
                        </button>
                      )}
                    </div>

                    {hasSubMenu && expanded && (
                      <div className="border-t border-[#EDE5D5] bg-white p-3 space-y-2">
                        {item.subMenu.map((sub) => {
                          const hasNested = Boolean(sub.subMenu?.length);
                          const nestedOpen = mobileExpandedNested === sub.path;
                          const IconComp = getIcon(sub.label);
                          const subMeta = getMeta(sub.label);

                          return (
                            <div
                              key={sub.path}
                              className="rounded-lg border border-[#EDE5D5]/80 bg-[#FFFDF9]"
                            >
                              <div className="flex items-center justify-between p-2.5">
                                <Link
                                  to={sub.path}
                                  onClick={closeAll}
                                  className="flex items-center gap-3 flex-1 min-w-0"
                                >
                                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#e6efea] text-[#0f3d26]">
                                    <IconComp className="h-4 w-4" />
                                  </span>
                                  <div className="min-w-0">
                                    <span className="block font-serif text-sm font-bold text-[#0f3d26] truncate">
                                      {sub.label}
                                    </span>
                                    <span className="block text-[11px] text-[#0f3d26]/60 truncate">
                                      {subMeta.badge}
                                    </span>
                                  </div>
                                </Link>
                                {hasNested && (
                                  <button
                                    type="button"
                                    onClick={() =>
                                      setMobileExpandedNested(
                                        nestedOpen ? null : sub.path,
                                      )
                                    }
                                    aria-label={`Toggle ${sub.label}`}
                                    className="p-1.5 rounded-full text-[#8b6534] hover:bg-[#FBF8F1]"
                                  >
                                    <ChevronDown
                                      className={`h-4 w-4 transition-transform ${
                                        nestedOpen ? "rotate-180" : ""
                                      }`}
                                    />
                                  </button>
                                )}
                              </div>

                              {hasNested && nestedOpen && (
                                <div className="border-t border-[#0f3d26]/10 bg-[#0f3d26] px-3 py-2.5 space-y-1.5 rounded-b-lg">
                                  {sub.subMenu.map((nested) => {
                                    const NestedIcon = getIcon(nested.label);
                                    return (
                                      <Link
                                        key={nested.path}
                                        to={nested.path}
                                        onClick={closeAll}
                                        className="flex items-center gap-2.5 rounded-lg bg-white/5 px-2.5 py-2 font-serif text-sm text-[#FAF5E8] hover:bg-white/10"
                                      >
                                        <NestedIcon className="h-3.5 w-3.5 text-[#C9A45C] shrink-0" />
                                        <span>{nested.label}</span>
                                      </Link>
                                    );
                                  })}
                                </div>
                              )}
                            </div>
                          );
                        })}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {renderMobileActions && (
              <div className="mt-4 pt-4 border-t border-[#EDE5D5] flex flex-wrap items-center gap-2.5">
                {renderMobileActions(closeAll)}
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

export default MegaMenu;

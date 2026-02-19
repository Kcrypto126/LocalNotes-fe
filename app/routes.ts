import { type RouteConfig, index, route, layout } from "@react-router/dev/routes";
import { PATHS } from "./router/path";

export default [
    index("routes/home.tsx"),
    route( PATHS.SIGNUP.url, PATHS.SIGNUP.path),
    route(PATHS.SIGNIN.url, PATHS.SIGNIN.path),
    route(PATHS.FORGOTPASSWORD.url, PATHS.FORGOTPASSWORD.path),
    route(PATHS.RESETPASSWORD.url, PATHS.RESETPASSWORD.path),
    route(PATHS.BUSINESS.url, PATHS.BUSINESS.path),


    layout("./features/dashboard/_layout.tsx",[
        route(PATHS.DASHBOARD.INDEX.url, PATHS.DASHBOARD.INDEX.path),
        route(PATHS.DASHBOARD.PROFILE.url, PATHS.DASHBOARD.PROFILE.path),
        route(PATHS.DASHBOARD.EXPLORE.url, PATHS.DASHBOARD.EXPLORE.path),
        route(PATHS.DASHBOARD.SMARTPICKS.url, PATHS.DASHBOARD.SMARTPICKS.path),
        route(PATHS.DASHBOARD.SMARTPICK.url, PATHS.DASHBOARD.SMARTPICK.path),
        route(PATHS.DASHBOARD.OTHERPROFILE.url, PATHS.DASHBOARD.OTHERPROFILE.path),
        route(PATHS.DASHBOARD.LIST.url, PATHS.DASHBOARD.LIST.path),
    ]),
    layout("./features/businessDashboard/_businessLayout.tsx", [
        route(PATHS.BUSINESSDASHBOARD.INDEX.url, PATHS.BUSINESSDASHBOARD.INDEX.path)
    ])
] satisfies RouteConfig;

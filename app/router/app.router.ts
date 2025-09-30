import { createBrowserRouter, type RouteObject, redirect } from "react-router";
import { PATHS } from "./path";
import Home from "../routes/home";
import SignIn from "../features/auth/sign-in/SignIn";
import SignUp from "../features/auth/sign-up/SignUp";
import DashboardLayout from "../features/dashboard/_layout";
import SessionManager, {SessionManagerKeys} from "~/utils/config/SessionManager";
import signUpService from "~/http/auth-api/auth.service";
// import  Dashboard  from "../routes/dashboard/index";

// export const router:RouteObject = createBrowserRouter([
//   {
//     path: PATHS.HOME.url,
//     element: Home,
//   },
//   {
//     path: PATHS.SIGNUP.url,
//     element: SignUp ,
//   },
//   {
//     path: PATHS.SIGNIN.url,
//     element: SignIn,
//   },
//   {
//     path: PATHS.DASHBOARD.INDEX.url,
//     element: <DashboardLayout />, 
//     children: [
//       {
//         index: true, // default route
//         element: <DashboardIndex />,
//       },
//     ],
//   },
// ]);

const HomeRoute: RouteObject = {
  path: PATHS.HOME.url,
  Component: Home,
};

const SignUpRoute: RouteObject = {
  path: PATHS.SIGNUP.url,
  Component: SignUp,
};
const SignInRoute: RouteObject = {
  path: PATHS.SIGNIN.url,
  Component: SignIn,
//   async loader() {
//     if (!SessionManager.Get(SessionManagerKeys.ACCESS_TOKEN)) {
//       return new Response("", { status: 200 });
//     }
//     const { error } = await authService.GetSignedInUser();
//     if (error) {
//       if (error.statusCode === 401) {
//         SessionManager.Eject(SessionManagerKeys.ACCESS_TOKEN);
//       }
//       return new Response("", { status: 200 });
//     }
//     return redirect(PATHS.DASHBOARD.INDEX.url + "?redirect=true");
//   },
};

/**
 * 🔹 Dashboard Routes
 */
const DashboardRoute: RouteObject = {
  path: PATHS.DASHBOARD.INDEX.url,
  Component: DashboardLayout,
//   async loader() {
//     if (!SessionManager.Get(SessionManagerKeys.ACCESS_TOKEN)) {
//       return redirect(PATHS.SIGNIN.url);
//     }
//     const { error } = await authService.GetSignedInUser();
//     if (error && error.statusCode === 401) {
//       SessionManager.Eject(SessionManagerKeys.ACCESS_TOKEN);
//       return redirect(PATHS.SIGNIN.url);
//     }
//     return new Response("", { status: 200 });
//   },
  children: [
    // {
    //   path: PATHS.DASHBOARD.PROJECTS.url,
    //   Component: ProjectsPage,
    // },
    // {
    //   path: PATHS.DASHBOARD.SETTINGS.url,
    //   Component: SettingsPage,
    // },
  ],
};

const AppRouter = createBrowserRouter([
  HomeRoute,
  SignUpRoute,
  SignInRoute,
  DashboardRoute,
]);

export { AppRouter };

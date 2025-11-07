// import Footer from "~/Components/layout/Footer";
// import Navbar from "~/Components/landing/Navbar";
import Navbar from "~/Components/layout/Navbar"
import Footer from "~/Components/layout/Footer";
import { Outlet } from "react-router";
import TopNav from "~/Components/layout/TopNav";
import { useUserStore } from '~/stores/UserStore';

export default function DashboardLayout() {
  const handleCreateList = () => {
    console.log('Create new list clicked');
  };

  const handleSearch = (query: string) => {
    console.log('Search query:', query);
  };

  const handleVoiceSearch = () => {
    console.log('Voice search activated');
  };

  const handleSettings = () => {
    console.log('Settings clicked');
  };

  const handleNotifications = () => {
    console.log('Notifications clicked');
  };

  const handleUserProfile = () => {
    console.log('User profile clicked');
  };
      const {user} = useUserStore()
      const userName = user?.name.split(" ")
      const firstName =userName ? userName[0] : undefined 
  return (
    <div className="">
      <Navbar
        userName={firstName ? firstName : ""}
        onCreateList={handleCreateList}
        onSearch={handleSearch}
        onVoiceSearch={handleVoiceSearch}
        onSettings={handleSettings}
        onNotifications={handleNotifications}
        // onUserProfile={handleUserProfile}
      />
      <main className="min-h-screen h-full pb-10 bg-slate-50">
        <TopNav />
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}

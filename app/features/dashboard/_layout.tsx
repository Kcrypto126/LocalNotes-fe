// import Footer from "~/Components/layout/Footer";
// import Navbar from "~/Components/landing/Navbar";
import Navbar from "~/Components/layout/Navbar"
import React, {useState, useEffect} from "react";
import Footer from "~/Components/layout/Footer";
import { Outlet } from "react-router";
import TopNav from "~/Components/layout/TopNav";
import { useUserStore } from '~/stores/UserStore';
import PublishedModal from "~/Components/chunks/draft-chunk/PublishedModal";
import { useListStore } from "~/stores/listStore";
import StepperForm from "~/Components/chunks/draft-chunk/StepperForm";

export default function DashboardLayout() {
  const [showPublishedModal, setShowPublishedModal] = useState(false)
  const {success, setSuccess} = useListStore()
  const [openModal, setOpenModal]= useState(false);
    useEffect(() => {
      if (success) {
  
        setOpenModal(false);
        
   
        setShowPublishedModal(true);
        const timer = setTimeout(() => {
          setSuccess(false);
        }, 3000);
        
        return () => clearTimeout(timer);
      }
    }, [success, setSuccess]);

  const handleCreateList = () => {
    console.log('Create new list clicked');
    setOpenModal(true)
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
      {showPublishedModal && (
        <PublishedModal
          isOpen={showPublishedModal}
          onClose={() => {
            setShowPublishedModal(false);
            setSuccess(false); // Reset success state when closing
          }}
        />
      )}
      {openModal && (
        <div className='fixed inset-0 bg-black/50 flex items-center justify-center z-50'>
          <StepperForm isNew={false} close={() => setOpenModal(false)} />
        </div>
      )}
    </div>
  );
}

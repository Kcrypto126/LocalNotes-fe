import React, { useState, useRef, useEffect } from "react";
import { Icon } from "@iconify/react";
import UiButton from "../UI/UiButton";
import { Link, useNavigate } from "react-router";
import { PATHS } from "~/router/path";
import { useUserStore } from "~/stores/UserStore";
import { useListStore } from "~/stores/listStore";

interface HeaderProps {
	userName?: string;
	onCreateList?: () => void;
	onSearch?: (query: string) => void;
	onVoiceSearch?: () => void;
	onSettings?: () => void;
	onNotifications?: () => void;
}

const Navbar: React.FC<HeaderProps> = ({
	userName = "Kaytlyn",
	onCreateList,
	onSearch,
	onVoiceSearch,
	onSettings,
	onNotifications,
}) => {
	const [searchQuery, setSearchQuery] = useState("");
	const [dropdownOpen, setDropdownOpen] = useState(false);
	const dropdownRef = useRef<HTMLDivElement | null>(null);
	const navigate = useNavigate();
	const {clearUser} = useUserStore();
	const {resetStepOneData} = useListStore();
	const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
		const value = e.target.value;
		setSearchQuery(value);
		onSearch?.(value);
	};

	const handleVoiceSearch = () => {
		onVoiceSearch?.();
	};

	const handleLogout = () => {
		localStorage.clear();
		navigate("/");
		setTimeout(()=>{
			clearUser();
		}, 2000)
	};

	// ✅ Close dropdown when clicking outside
	useEffect(() => {
		const handleClickOutside = (event: MouseEvent) => {
			if (
				dropdownRef.current &&
				!dropdownRef.current.contains(event.target as Node)
			) {
				setDropdownOpen(false);
			}
		};
		document.addEventListener("mousedown", handleClickOutside);
		return () => {
			document.removeEventListener("mousedown", handleClickOutside);
		};
	}, []);

	return (
		<header className="bg-white border-b border-gray-200 px-[3%] py-4">
			<div className="flex items-center justify-between max-w-full">
				{/* Logo */}
				<Link to={PATHS.HOME.url}>
					<div className="flex-shrink-0">
						<h1 className="text-2xl font-bold text-gray-800">
							Local<span className="text-orange-500">Notes</span>
						</h1>
					</div>
				</Link>

				{/* Search Bar */}
				<div className="flex-1 max-w-2xl mx-8">
					<div className="relative">
						<div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
							<Icon
								icon="iconamoon:search-thin"
								width="24"
								height="24"
								style={{ color: "#999" }}
							/>
						</div>
						<input
							type="text"
							value={searchQuery}
							onChange={handleSearchChange}
							placeholder="Explore the notes..."
							className="block w-full pl-12 pr-12 py-3 border border-gray-200 rounded-full bg-gray-50 text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all duration-200"
						/>
						<div className="absolute inset-y-0 right-0 pr-4 flex items-center">
							<button
								onClick={handleVoiceSearch}
								className="p-1 rounded-full hover:bg-gray-200 transition-colors duration-200"
								aria-label="Voice search"
							>
								<Icon
									icon="lets-icons:mic-light"
									width="24"
									height="24"
									style={{ color: "#000" }}
								/>
							</button>
						</div>
					</div>
				</div>

				{/* Right Side Actions */}
				<div className="flex items-center space-x-3">
					{/* Create New List Button */}
					<UiButton
						children={"Create New List"}
						frontIcon={
							<Icon
								icon="mdi:plus"
								width="24"
								height="24"
								style={{ color: "#fff" }}
							/>
						}
						className="bg-primary text-white font-semibold"
						onClick={onCreateList}
					/>

					{/* Settings */}
					<button
						onClick={onSettings}
						className="p-2 rounded-full hover:bg-gray-100 transition-colors duration-200"
						aria-label="Settings"
					>
						<Icon
							icon="akar-icons:gear"
							width="24"
							height="24"
							style={{ color: "#000" }}
						/>
					</button>

					{/* Notifications */}
					<button
						onClick={onNotifications}
						className="p-2 rounded-full hover:bg-gray-100 transition-colors duration-200 relative"
						aria-label="Notifications"
					>
						<Icon
							icon="bxs:bell"
							width="24"
							height="24"
							style={{ color: "#000" }}
						/>
					</button>

					{/* User Profile Dropdown */}
					<div className="relative" ref={dropdownRef}>
						<button
							onClick={() => setDropdownOpen(!dropdownOpen)}
							className="flex items-center space-x-2 p-1 rounded-full hover:bg-gray-100 transition-colors duration-200"
							aria-label="User profile"
						>
							<div className="h-8 w-8 bg-orange-500 rounded-full flex items-center justify-center">
								<span className="text-white text-sm font-medium">
									{userName.charAt(0).toUpperCase()}
								</span>
							</div>
							<span className="text-gray-700 font-medium hidden sm:block">
								{userName}
							</span>
							<svg
								className="h-4 w-4 text-gray-400 hidden sm:block"
								fill="none"
								stroke="currentColor"
								viewBox="0 0 24 24"
							>
								<path
									strokeLinecap="round"
									strokeLinejoin="round"
									strokeWidth={2}
									d="M19 9l-7 7-7-7"
								/>
							</svg>
						</button>

						{/* Dropdown Menu */}
						{dropdownOpen && (
							<div className="absolute right-0 mt-2 w-40 bg-white border border-gray-200 rounded-md shadow-lg z-20">
								<Link
									to={PATHS.DASHBOARD.PROFILE.url}
									className="block px-4 py-2 text-gray-700 hover:bg-gray-100 text-sm"
									onClick={() => setDropdownOpen(false)}
								>
									<Icon
										icon="mdi:user-outline"
										className="inline-block mr-2 text-gray-600"
									/>
									Profile
								</Link>
								<button
									onClick={handleLogout}
									className="w-full text-left px-4 py-2 text-red-600 hover:bg-gray-100 text-sm flex items-center"
								>
									<Icon
										icon="mdi:logout"
										className="inline-block mr-2"
									/>
									Logout
								</button>
							</div>
						)}
					</div>
				</div>
			</div>
		</header>
	);
};

export default Navbar;

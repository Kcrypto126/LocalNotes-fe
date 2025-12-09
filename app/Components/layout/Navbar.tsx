import React, { useState, useRef, useEffect } from "react";
import { Icon } from "@iconify/react";
import UiButton from "../UI/UiButton";
import { Link, useNavigate } from "react-router";
import { PATHS } from "~/router/path";
import { useUserStore } from "~/stores/UserStore";
import type { notificationDAO, notificationItemDAO } from "~/http/account-api/types";
import accountServices from "~/http/account-api/account.services";
import { useNotificationStore } from "~/stores/notificationStore";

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
	const [notificationModalOpen, setNotificationModalOpen] = useState(false);
	const dropdownRef = useRef<HTMLDivElement | null>(null);
	const notificationRef = useRef<HTMLDivElement | null>(null);
	const [notifications, setNotifications] = useState<notificationItemDAO[]>([])
	const [currentPage, setCurrentPage] = useState(1);
	const [totalPages, setTotalPages] = useState(1);
	const [isLoading, setIsLoading] = useState(false);
	const [unreadCount, setUnreadCount] = useState(0);
	const navigate = useNavigate();
	const {clearUser} = useUserStore();	
	const {notification, setNotification} = useNotificationStore()
	
	const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
		const value = e.target.value;
		setSearchQuery(value);
		onSearch?.(value);
	};
	
	const fetchNotifications = async (page: number = 1) => {
		try {
			setIsLoading(true);
			const response = await accountServices.getNotification({ page });
			console.log("Full API Response:", response);
			console.log("Response data:", response?.data);
			
			// Check the actual structure of the response
			if (response?.data) {
				// Try different possible response structures
				let notificationData = [];
				let paginationInfo = { page: 1, total: 1 };
				
				if (response.data.data?.data) {
					// Structure: data.data.data
					notificationData = response.data.data.data;
					paginationInfo = response.data.data.pagination;
				} else if (response.data.data) {
					// Structure: data.data
					notificationData = response.data.data;
					paginationInfo = response.data.pagination || { page: 1, total: 1 };
				} else if (Array.isArray(response.data)) {
					// Structure: direct array
					notificationData = response.data;
				}
				
				console.log("Notification data to set:", notificationData);
				
				// Set to store
				setNotification(notificationData);
				// Set to local state for component
				setNotifications(notificationData);
				setCurrentPage(paginationInfo.page);
				setTotalPages(paginationInfo.total/10);
				
				// Update unread count
				if (notificationData.length > 0) {
					const unread = notificationData.filter(n => !n.read).length;
					setUnreadCount(unread);
				}
			}
		} catch (error) {
			console.error("Error fetching notifications:", error);
		} finally {
			setIsLoading(false);
		}
	};

	const handleVoiceSearch = () => {
		onVoiceSearch?.();
	};

	const handleLogout = () => {
		localStorage.clear();
		navigate("/");
		setTimeout(() => {
			clearUser();
		}, 2000);
	};

	const handleNotificationClick = () => {
		setNotificationModalOpen(!notificationModalOpen);
		if (!notificationModalOpen) {
			fetchNotifications(1);
		}
		onNotifications?.();
	};

	const handleMarkAllAsRead = async () => {
		try {
			await accountServices.markAllNotificationsAsRead();
			setNotifications(prev => 
				prev.map(notification => ({ ...notification, read: true }))
			);
			// Also update store notifications
			if (notification) {
				setNotification(notification.map(n => ({ ...n, read: true })));
			}
			setUnreadCount(0);
		} catch (error) {
			console.error("Error marking all as read:", error);
		}
	};

	const handlePageChange = (page: number) => {
		if (page >= 1 && page <= totalPages) {
			fetchNotifications(page);
		}
	};

	const formatDate = (dateString: string) => {
		if (!dateString) return 'Just now';
		
		const date = new Date(dateString);
		const now = new Date();
		const diffMs = now.getTime() - date.getTime();
		const diffMins = Math.floor(diffMs / 60000);
		const diffHours = Math.floor(diffMins / 60);
		const diffDays = Math.floor(diffHours / 24);
		
		if (diffMins < 1) return 'Just now';
		if (diffMins < 60) return `${diffMins}m ago`;
		if (diffHours < 24) return `${diffHours}h ago`;
		if (diffDays < 7) return `${diffDays}d ago`;
		return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
	};

	// Helper function to generate notification text based on type
	const generateNotificationText = (item: notificationItemDAO) => {
		if (item.text) return item.text;
		
		// Generate text based on notification type and related data
		const accountName = item.related_account?.name || 'Someone';
		const listName = item.related_list?.name || 'a list';
		
		switch(item.notification_type) {
			case 'list_shared':
				return `${accountName} shared the list "${listName}" with you`;
			case 'new_follower':
				return `${accountName} started following you`;
			case 'list_update':
				return `${accountName} updated "${listName}"`;
			case 'comment':
				return `${accountName} commented on "${listName}"`;
			case 'like':
				return `${accountName} liked your list "${listName}"`;
			default:
				return `New notification from ${accountName}`;
		}
	};

	// Helper function to get appropriate icon based on notification type
	const getNotificationIcon = (type: string) => {
		switch(type) {
			case 'list_shared':
				return 'ph:share-network';
			case 'new_follower':
				return 'ph:user-plus';
			case 'list_update':
				return 'ph:pencil-simple';
			case 'comment':
				return 'ph:chat-circle';
			case 'like':
				return 'ph:heart';
			default:
				return 'ph:bell';
		}
	};

	// // Helper function to get icon color based on type
	// const getNotificationIconColor = (type: string) => {
	// 	switch(type) {
	// 		case 'list_shared':
	// 			return 'text-blue-500 bg-blue-50';
	// 		case 'new_follower':
	// 			return 'text-green-500 bg-green-50';
	// 		case 'list_update':
	// 			return 'text-purple-500 bg-purple-50';
	// 		case 'comment':
	// 			return 'text-yellow-500 bg-yellow-50';
	// 		case 'like':
	// 			return 'text-red-500 bg-red-50';
	// 		default:
	// 			return 'text-orange-500 bg-orange-50';
	// 	}
	// };

	const handleNotificationItemClick = (item: notificationItemDAO) => {
		if (item.related_list?.id) {
			navigate(`/list/${item.related_list.id}`);
		} else if (item.related_account?.id) {
			navigate(`/profile/${item.related_account.id}`);
		}
		setNotificationModalOpen(false);
	};

	useEffect(() => {
		const handleClickOutside = (event: MouseEvent) => {
			if (
				dropdownRef.current &&
				!dropdownRef.current.contains(event.target as Node)
			) {
				setDropdownOpen(false);
			}
			
			// Handle notification modal
			if (
				notificationRef.current &&
				!notificationRef.current.contains(event.target as Node)
			) {
				setNotificationModalOpen(false);
			}
		};
		
		document.addEventListener("mousedown", handleClickOutside);
		return () => {
			document.removeEventListener("mousedown", handleClickOutside);
		};
	}, []);

	// Fetch initial notifications count
	useEffect(() => {
		fetchNotifications(1);
	}, []);

	return (
		<>
			<header className="bg-white border-b border-gray-200 px-[3%] py-4">
				<div className="flex items-center justify-between max-w-full">
					{/* Logo */}
					<Link to={PATHS.HOME.url}>
						<div className="shrink-0">
							<h1 className="text-2xl font-bold text-gray-800">
								Local<span className="text-orange-500">Notes</span>
							</h1>
						</div>
					</Link>

					{/* Search Bar */}
					<div className="hidden md:block md:flex-1 max-w-2xl mx-8">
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

					<div className="flex items-center space-x-3">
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
							className="bg-primary text-white font-semibold hidden md:inline-flex"
							onClick={onCreateList}
						/>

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
						<div className="relative" ref={notificationRef}>
							<button
								onClick={handleNotificationClick}
								className="p-2 rounded-full hover:bg-gray-100 transition-colors duration-200 relative"
								aria-label="Notifications"
							>
								<Icon
									icon="bxs:bell"
									width="24"
									height="24"
									style={{ color: "#000" }}
								/>
								{unreadCount > 0 && (
									<span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
										{unreadCount > 9 ? '9+' : unreadCount}
									</span>
								)}
							</button>

							{/* Notification Modal */}
							{notificationModalOpen && (
								<div className="absolute -right-16 md:right-0 mt-2 w-96 bg-white border border-gray-200 rounded-lg shadow-xl z-50 max-h-[500px] flex flex-col">
									{/* Header */}
									<div className="p-4 border-b border-gray-200">
										<div className="flex items-center justify-between">
											<h3 className="text-lg font-semibold text-gray-900">Notifications</h3>
											<div className="flex items-center gap-2">
												{unreadCount > 0 && (
													<button
														onClick={handleMarkAllAsRead}
														className="text-sm text-primary hover:text-orange-600 font-medium"
													>
														Mark all as read
													</button>
												)}
												<button
													onClick={() => setNotificationModalOpen(false)}
													className="p-1 hover:bg-gray-100 rounded-full"
												>
													<Icon icon="ph:x" className="w-5 h-5 text-gray-500" />
												</button>
											</div>
										</div>
									</div>

									{/* Notifications List */}
									<div className="flex-1 overflow-y-auto">
										{isLoading ? (
											<div className="flex items-center justify-center py-8">
												<div className="w-8 h-8 border-2 border-orange-200 border-t-orange-500 rounded-full animate-spin"></div>
											</div>
										) : (!notification || notification.length === 0) ? (
											<div className="flex flex-col items-center justify-center py-8 text-center">
												<Icon icon="ph:bell-slash" className="w-12 h-12 text-gray-300 mb-3" />
												<p className="text-gray-500">No notifications yet</p>
												<p className="text-sm text-gray-400 mt-1">We'll notify you when something arrives</p>
											</div>
										) : (
											<div className="divide-y divide-gray-100">
												{notification.map((item) => {
													const notificationText = generateNotificationText(item);
													const notificationIcon = getNotificationIcon(item.notification_type);
													const accountName = item.related_account?.name;
													const listName = item.related_list?.name;
													const isFollowed = item.related_account?.account_is_followed;
													
													return (
														<div
															key={item.id}
															className={`p-4 hover:bg-gray-50 transition-colors cursor-pointer`}
															onClick={() => handleNotificationItemClick(item)}
														>
															<div className="flex gap-3">
																{/* Notification Icon */}
																<div className={`p-2 rounded-full text-black flex-shrink-0`}>
																	<Icon icon={notificationIcon} className="w-5 h-5" />
																</div>
																
																<div className="flex-1 min-w-0">
																	{/* Account Avatar and Name */}
																	<div className="flex items-center gap-2 mb-1">
																		{item.related_account?.profile_image ? (
																			<img 
																				src={item.related_account.profile_image} 
																				alt={accountName}
																				className="w-6 h-6 rounded-full"
																			/>
																		) : (
																			<div className="w-6 h-6 bg-orange-500 rounded-full flex items-center justify-center">
																				<span className="text-white text-xs font-medium">
																					{accountName?.charAt(0).toUpperCase() || 'U'}
																				</span>
																			</div>
																		)}
																		<span className="text-sm font-medium text-gray-900">
																			{accountName}
																		</span>
																		{isFollowed && (
																			<span className="text-xs px-2 py-0.5 bg-green-100 text-green-800 rounded-full">
																				Following
																			</span>
																		)}
																	</div>
																	
																	{/* Notification Text */}
																	<p className="text-sm text-gray-900">
																		{notificationText}
																	</p>
																	
																	{/* List Info (if available) */}
																	{item.related_list && (
																		<div className="mt-2 flex items-center gap-2 text-xs text-gray-600">
																			<Icon icon="ph:list-bullets" className="w-4 h-4" />
																			<span className="truncate">{listName}</span>
																		</div>
																	)}
																	
																	{/* Time and Status */}
																	<div className="flex items-center justify-between mt-2">
																		<span className="text-xs text-gray-500">
																			{formatDate(item.created_at)}
																		</span>
																		<div className="flex items-center gap-2">
	
																		</div>
																	</div>
																</div>
															</div>
														</div>
													);
												})}
											</div>
										)}
									</div>

									{notification?.length! > 0 && (
										<div className="p-4 border-t border-gray-200">
											<div className="flex items-center justify-between">
												<button
													onClick={() => handlePageChange(currentPage - 1)}
													disabled={currentPage === 1}
													className="px-3 py-1 text-sm font-medium text-gray-700 bg-gray-100 rounded-lg hover:bg-gray-200 disabled:opacity-50 disabled:cursor-not-allowed"
												>
													Previous
												</button>
												<span className="text-sm text-gray-700">
													Page {currentPage} of {totalPages}
												</span>
												<button
													onClick={() => handlePageChange(currentPage + 1)}
													disabled={currentPage === totalPages}
													className="px-3 py-1 text-sm font-medium text-gray-700 bg-gray-100 rounded-lg hover:bg-gray-200 disabled:opacity-50 disabled:cursor-not-allowed"
												>
													Next
												</button>
											</div>
										</div>
									)}
								</div>
							)}
						</div>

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
		</>
	);
};

export default Navbar;
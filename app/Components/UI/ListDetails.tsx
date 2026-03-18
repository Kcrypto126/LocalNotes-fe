import { Icon } from "@iconify/react";
import { useState, useEffect, useRef } from "react";
import { useParams, useNavigate } from "react-router";
import { useDraft } from "../chunks/draft-chunk/useDraft";
import listService from "~/http/list-api/list.service";
import { formatDate } from "~/utils/helpers/ui-helpers";
import { useUserStore } from "~/stores/UserStore";
import accountServices from "~/http/account-api/account.services";
import { PATHS } from "~/router/path";
import { Link } from "react-router";
import {
  WhatsappShareButton,
  TwitterShareButton,
  FacebookShareButton,
  TelegramShareButton,
  WhatsappIcon,
  XIcon,
  FacebookIcon,
  TelegramIcon,
} from "react-share";

interface Comment {
  id: string;
  list: string;
  parent: string | null;
  content: string;
  account: {
    id: string;
    name: string;
    profile_image: string | null;
  };
  replies_count: number;
  created_at: string;
  likes_count: number;
}

const ListDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { user } = useUserStore();
  const h = useDraft(id!);
  const listData = h.existing?.data;
  const {
    name: title = "",
    notes: description = "",
    account = { id: "", name: "", profile_image: null },
    location = { city: "", region: "", country: "", latitude: 0, longitude: 0 },
    category = "",
    personality_color = {},
    is_liked = false,
    is_saved = false,
    account_is_followed = false,
    likes: reactions = 0,
    saves = 0,
    isPinned = false,
    shared_with = [],
    items: tags = [],
    created_at: published_at = "",
  } = listData ?? {};

  const [showSharePopover, setShowSharePopover] = useState(false);
  const [copied, setCopied] = useState(false);
  const sharePopoverRef = useRef<HTMLDivElement>(null);

  const shareUrl = `${window.location.origin}/dashboard/list/${id}`;
  const shareTitle = title;
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (
        sharePopoverRef.current &&
        !sharePopoverRef.current.contains(e.target as Node)
      ) {
        setShowSharePopover(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleCopy = () => {
    navigator.clipboard.writeText(shareUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };
  // Local interaction state
  const [likeLoading, setLikeLoading] = useState<string | null>(null);
  const [saveLoading, setSaveLoading] = useState<string | null>(null);
  const [followLoading, setFollowLoading] = useState<string | null>(null);
  const [localLikedState, setLocalLikedState] = useState(is_liked);
  const [localSavedState, setLocalSavedState] = useState(is_saved);
  const [localFollowState, setLocalFollowState] =
    useState(!!account_is_followed);
  const [localReactions, setLocalReactions] = useState<number>(reactions);
  const [localSaves, setLocalSaves] = useState<number>(saves);

  // Comments state
  const [comments, setComments] = useState<Comment[]>([]);
  const [commentsLoading, setCommentsLoading] = useState(false);
  const [commentText, setCommentText] = useState("");
  const [submittingComment, setSubmittingComment] = useState(false);
  const [replyTo, setReplyTo] = useState<Comment | null>(null);
  const [expandedReplies, setExpandedReplies] = useState<Set<string>>(
    new Set(),
  );
  const [localShares, setLocalShares] = useState<number>(shared_with.length);
  const [localSharedState, setLocalSharedState] = useState(shared_with.length > 0);
  const [shareLoading, setShareLoading] = useState<string | null>(null);
  const [commentLoading, setCommentLoading] = useState<string | null>(null);
  const [localCommentState, setLocalCommentState] = useState(false);
  const [pagination, setPagination] = useState({ page: 1, next: 0, total: 0 });

  const commentInputRef = useRef<HTMLTextAreaElement>(null);

  // Sync local state when listData loads
  useEffect(() => {
    if (listData) {
      setLocalLikedState(listData.is_liked ?? false);
      setLocalSavedState(listData.is_saved ?? false);
      setLocalFollowState(!!listData.account_is_followed);
      setLocalReactions(listData.likes ?? 0);
      setLocalSaves(listData.saves ?? 0);
      setLocalShares(listData.shared_with.length);
    }
  }, [listData]);

  // Fetch comments on mount
  useEffect(() => {
    if (id) fetchComments();
  }, [id]);

  const fetchComments = async (page = 1) => {
    setCommentsLoading(true);
    try {
      const response = await listService.fetchListComments(id!, { page });
      if (response.data) {
        setComments(response.data.data);
      }
      setPagination(
        response.data?.pagination || { page: 1, next: 0, total: 0 },
      );
    } catch (error) {
      console.error("Failed to fetch comments:", error);
    } finally {
      setCommentsLoading(false);
    }
  };

  const fetchReplies = async (parentId: string) => {
    try {
      const response = await listService.fetchListComments(id!, {
        parent: parentId,
      });
      return response.data?.data ?? [];
    } catch (error) {
      console.error("Failed to fetch replies:", error);
      return [];
    }
  };

  const toggleReplies = async (commentId: string) => {
    const newExpanded = new Set(expandedReplies);
    if (newExpanded.has(commentId)) {
      newExpanded.delete(commentId);
    } else {
      newExpanded.add(commentId);
      const comment = comments.find((c) => c.id === commentId);
      if (comment && comment.replies_count > 0) {
        const replies = await fetchReplies(commentId);
        setComments((prev) => [...prev, ...(replies ?? [])]);
      }
    }
    setExpandedReplies(newExpanded);
  };

  const handleSubmitComment = async () => {
    if (!commentText.trim()) return;
    setSubmittingComment(true);
    try {
      const newComment = await listService.createListComment(
        id!,
        { content: commentText },
        replyTo?.id,
      );

      if (!newComment?.data?.data) {
        console.error("No comment data returned");
        return;
      }

      if (replyTo) {
        setComments((prev) => {
          const parentIndex = prev.findIndex((c) => c.id === replyTo.id);
          if (parentIndex === -1) return prev;

          const withReply = [
            ...prev.slice(0, parentIndex + 1),
            newComment.data?.data,
            ...prev.slice(parentIndex + 1),
          ].filter((c): c is Comment => c !== undefined);

          return withReply.map((c) =>
            c?.id === replyTo.id
              ? { ...c, replies_count: c.replies_count + 1 }
              : c,
          );
        });
      } else {
        setComments((prev) => [newComment.data?.data as Comment, ...prev]);
      }

      setCommentText("");
      setReplyTo(null);
    } catch (error) {
      console.error("Failed to submit comment:", error);
    } finally {
      setSubmittingComment(false);
    }
  };

  const handleReply = (comment: Comment) => {
    setReplyTo(comment);
    commentInputRef.current?.focus();
  };

  const cancelReply = () => {
    setReplyTo(null);
    setCommentText("");
  };

  const handleLikeComment = async (commentId: string) => {
    if (commentLoading) return;
    setCommentLoading(commentId);
    try {
      await listService.likeUnlikeComment(commentId);
      setLocalCommentState(!localCommentState);
      fetchComments();
    } catch (err) {
      console.error(`Failed to toggle like for comment ${commentId}:`, err);
    } finally {
      setCommentLoading(null);
    }
  };

  const toggleFollow = async (userId: string) => {
    if (followLoading) return;
    setFollowLoading(userId);
    try {
      if (localFollowState) {
        await accountServices.unfollowUser(userId);
      } else {
        await accountServices.followUser(userId);
      }
      setLocalFollowState(!localFollowState);
    } catch (err) {
      console.error(`Failed to toggle follow for user ${userId}:`, err);
    } finally {
      setFollowLoading(null);
    }
  };

  const handleLike = async () => {
    if (likeLoading || !id) return;
    setLikeLoading(id);
    try {
      await listService.likeUnlikeList(id);
      const newLikedState = !localLikedState;
      setLocalLikedState(newLikedState);
      setLocalReactions((prev) => (newLikedState ? prev + 1 : prev - 1));
    } catch (err) {
      console.error(`Failed to toggle like for list ${id}:`, err);
    } finally {
      setLikeLoading(null);
    }
  };

  const handleSave = async () => {
    if (saveLoading || !id) return;
    setSaveLoading(id);
    try {
      await listService.saveUnsaveList(id);
      const newSavedState = !localSavedState;
      setLocalSavedState(newSavedState);
      setLocalSaves((prev) => (newSavedState ? prev + 1 : prev - 1));
    } catch (err) {
      console.error(`Failed to toggle save for list ${id}:`, err);
    } finally {
      setSaveLoading(null);
    }
  };
  const handleShare = async ()=>{
    if (shareLoading || !id) return;
    setShareLoading(id);
    const medium = null
    try {
      await listService.shareList(id, medium);
      const newSharedState = !localSharedState;
      setLocalSharedState(newSharedState);
      setLocalShares((prev) => (newSharedState ? prev + 1 : prev - 1));
    } catch (err) {
      console.error(`Failed to toggle share for list ${id}:`, err);
    } finally {
      setShareLoading(null);
    }
  }

  const isUser = user?.id === account.id;

  const gradientStops = Object.entries(personality_color || {})
    .sort(([, a], [, b]) => b - a)
    .map(([color]) => color);

  const gradientStyle =
    gradientStops.length === 0
      ? { background: "#9ca3af" }
      : {
          background: `linear-gradient(135deg, ${gradientStops.slice(2, 4).join(", ")})`,
        };

  // Render a single comment (same logic as before)
  const renderComment = (comment: Comment, isReply = false) => {
    const isExpanded = expandedReplies.has(comment.id);
    const replies = comments.filter((c) => c.parent === comment.id);

    return (
      <div key={comment.id} className={isReply ? "ml-12" : ""}>
        <div className="flex justify-between items-start mb-4">
          <div className="flex gap-3">
            <div className="shrink-0">
              {comment.account.profile_image ? (
                <img
                  src={comment.account.profile_image}
                  alt={comment.account.name}
                  className="w-10 h-10 rounded-full object-cover"
                />
              ) : (
                <div className="w-10 h-10 rounded-full bg-primary text-white flex items-center justify-center font-semibold">
                  {comment.account.name.charAt(0)}
                </div>
              )}
            </div>
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-1">
                <span className="font-semibold text-gray-900">
                  {comment.account.name}
                </span>
                <span className="text-sm text-gray-500">
                  {formatDate(comment.created_at)}
                </span>
              </div>
              <p className="text-gray-700 mb-2">{comment.content}</p>
              <div className="flex items-center gap-4 text-sm">
                <button
                  onClick={() => handleReply(comment)}
                  className="text-gray-500 hover:text-gray-700"
                >
                  Reply
                </button>
                {comment.replies_count > 0 && (
                  <button
                    onClick={() => toggleReplies(comment.id)}
                    className="text-gray-500 hover:text-gray-700"
                  >
                    {isExpanded ? "Hide" : "View"} {comment.replies_count}{" "}
                    {comment.replies_count === 1 ? "reply" : "replies"}
                  </button>
                )}
              </div>
            </div>
          </div>
          <button
            onClick={() => handleLikeComment(comment.id)}
            className={`flex items-center flex-col gap-1 ${localCommentState ? "text-red-500" : "text-gray-500"} hover:text-gray-700`}
          >
            {commentLoading === comment.id ? (
              <Icon
                icon="svg-spinners:ring-resize"
                className="w-4 h-4 sm:w-5 sm:h-5"
              />
            ) : localCommentState || comment.likes_count > 0 ? (
              <Icon icon="mdi:heart" className="w-4 h-4 text-red-500" />
            ) : (
              <Icon icon="mdi:heart-outline" className="w-4 h-4" />
            )}
            <span>{comment.likes_count}</span>
          </button>
        </div>
        {isExpanded && replies.length > 0 && (
          <div className="ml-12">
            {replies.map((reply) => renderComment(reply, true))}
          </div>
        )}
      </div>
    );
  };

  const closeModal = () => navigate(-1);

  if (!listData) {
    return (
      <div className="fixed inset-0 z-50 overflow-hidden">
        <div className="fixed inset-0 bg-black/50" onClick={closeModal} />
        <div className="flex min-h-full items-center justify-center">
          <Icon
            icon="svg-spinners:ring-resize"
            className="w-10 h-10 text-white"
          />
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Backdrop — click to close */}
      <div
        className="fixed inset-0 bg-black/50 transition-opacity"
        onClick={closeModal}
      />

      {/* Modal panel */}
      <div className="flex min-h-full items-center justify-center p-4">
        <div className="relative w-full max-w-6xl h-[90vh] transform overflow-hidden bg-white shadow-xl transition-all flex flex-col md:flex-row">
          <div className="flex flex-col md:flex-row w-full h-full">
            {/* Left column — list content */}
            <div className="w-full md:w-1/2 border-r border-gray-200 overflow-y-auto">
              <div className="p-6">
                {/* Header */}
                <div className="flex items-start justify-between mb-6">
                  <div className="flex items-start space-x-3">
                    <div>
                      {account.profile_image === null ? (
                        <div className="bg-primary text-white text-2xl rounded-full w-12 h-12 flex items-center justify-center">
                          {account.name.charAt(0)}
                        </div>
                      ) : (
                        <img
                          src={account.profile_image}
                          alt={account.name}
                          className="w-12 h-12 rounded-full object-cover"
                        />
                      )}
                    </div>
                    <div>
                      {!isUser ? (
                        <Link
                          to={PATHS.DASHBOARD.OTHERPROFILE.url.replace(
                            ":id",
                            account.id,
                          )}
                          className="font-semibold text-gray-900 hover:underline"
                        >
                          {account.name}
                        </Link>
                      ) : (
                        <div className="font-semibold text-gray-900">
                          {account.name}
                        </div>
                      )}
                      <div className="text-sm text-gray-500">
                        {formatDate(published_at)}
                      </div>
                    </div>
                  </div>

                  {/* Follow / Options */}
                  {!isUser && (
                    <button
                      onClick={() => toggleFollow(account.id)}
                      disabled={followLoading === account.id}
                      className={`px-4 py-1.5 flex items-center gap-2 text-sm transition-colors duration-200 ${
                        localFollowState ? "text-green-500" : "text-gray-500"
                      } ${followLoading === account.id ? "opacity-50 cursor-not-allowed" : ""}`}
                    >
                      {followLoading === account.id ? (
                        <Icon
                          icon="svg-spinners:ring-resize"
                          className="w-4 h-4"
                        />
                      ) : localFollowState ? (
                        "Following"
                      ) : (
                        <>
                          <Icon icon="ic:twotone-plus" className="w-4 h-4" />
                          Follow
                        </>
                      )}
                    </button>
                  )}
                </div>

                {/* Title */}
                <h2 className="text-2xl font-bold text-gray-900 mb-4">
                  {title}
                </h2>

                {/* Full Description */}
                <div className="mb-6">
                  <div
                    className="text-gray-700 tiptap-editor prose max-w-none"
                    dangerouslySetInnerHTML={{ __html: description }}
                  />
                </div>

                {/* Tags (items) */}
                {tags && tags.length > 0 && (
                  <div className="space-y-1 mb-6">
                    {tags.map((tag: any) => (
                      <div key={tag.id} className="p-4">
                        <span className="font-medium text-gray-900">
                          {tag?.business?.name ||
                            tag?.unverified_business?.name}
                        </span>
                        <div className="flex gap-2 flex-wrap">
                          {tag?.tags?.map((tagItem: any) => (
                            <span
                              key={tagItem.id}
                              className="text-blue-400 text-sm font-medium"
                            >
                              {tagItem.name},
                            </span>
                          ))}
                        </div>
                        <p className="text-sm text-gray-600">
                          {tag.description}
                        </p>
                      </div>
                    ))}
                  </div>
                )}

                {/* Location & Category */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {location && (
                    <span className="px-3 py-1.5 rounded-lg text-sm text-gray-600 bg-gray-100 flex items-center">
                      <Icon icon="ph:map-pin-fill" className="w-4 h-4 mr-2" />
                      {location?.city && `${location.city}, `}
                      {location?.country}
                    </span>
                  )}
                  {category && (
                    <span className="px-3 py-1.5 rounded-lg text-sm text-gray-600 bg-gray-100">
                      {category}
                    </span>
                  )}
                  {gradientStops.length > 0 && (
                    <span
                      style={gradientStyle}
                      className="rounded-md py-1.5 text-sm px-3 text-white"
                    >
                      Personality
                    </span>
                  )}
                </div>

                {/* Stats Bar */}
                <div className="flex items-center gap-6 py-4 border-t border-gray-200">
                  <button
                    onClick={handleLike}
                    disabled={likeLoading === id}
                    className="flex items-center gap-2 text-gray-600 hover:text-gray-900"
                  >
                    {likeLoading === id ? (
                      <Icon
                        icon="svg-spinners:ring-resize"
                        className="w-5 h-5"
                      />
                    ) : localLikedState ? (
                      <span className="flex items-center">
                        <Icon
                          icon="ph:thumbs-up-fill"
                          className="text-blue-500 w-5 h-5"
                        />
                        <Icon
                          icon="mdi:heart"
                          width="20"
                          height="20"
                          style={{ color: "#FF5454" }}
                          className="-ml-2"
                        />
                      </span>
                    ) : (
                      <span className="flex items-center">
                        <Icon
                          icon="ph:thumbs-up-light"
                          className="text-gray-400 w-5 h-5"
                        />
                        <Icon
                          icon="mdi:heart-outline"
                          width="20"
                          height="20"
                          style={{ color: "#999" }}
                          className="-ml-2"
                        />
                      </span>
                    )}
                    <span className="text-sm font-medium">
                      {localReactions} reaction{localReactions !== 1 ? "s" : ""}
                    </span>
                  </button>

                  <button
                    onClick={handleSave}
                    disabled={saveLoading === id}
                    className="flex items-center gap-2 text-gray-600 hover:text-gray-900"
                  >
                    {saveLoading === id ? (
                      <Icon
                        icon="svg-spinners:ring-resize"
                        className="w-5 h-5"
                      />
                    ) : localSavedState ? (
                      <Icon
                        icon="ph:bookmark-fill"
                        className="w-5 h-5 text-primary"
                      />
                    ) : (
                      <Icon icon="ph:bookmark-light" className="w-5 h-5" />
                    )}
                    <span className="text-sm font-medium">
                      {localSaves} saved
                    </span>
                  </button>

                  <div className="relative" ref={sharePopoverRef}>
                    <button
                      onClick={() => {
                        handleShare();
                        setShowSharePopover((prev) => !prev);
                      }}
                      className="flex items-center gap-2 text-gray-600 hover:text-gray-900"
                    >
                      <Icon icon="ph:share" className="w-5 h-5" />
                      <span className="text-sm font-medium">
                        {localShares} share
                        {localShares !== 1 ? "s" : ""}
                      </span>
                    </button>

                    {showSharePopover && (
                      <div className="absolute bottom-10 left-0 z-50 bg-white border border-gray-200 rounded-xl shadow-lg p-4 w-64">
                        <p className="text-sm font-semibold text-gray-700 mb-3">
                          Share this list
                        </p>

                        {/* Social share buttons */}
                        <div className="flex items-center gap-3 mb-4">
                          <WhatsappShareButton
                            url={shareUrl}
                            title={shareTitle}
                          >
                            <WhatsappIcon size={36} round />
                          </WhatsappShareButton>

                          <TwitterShareButton url={shareUrl} title={shareTitle}>
                            <XIcon size={36} round />
                          </TwitterShareButton>

                          <FacebookShareButton url={shareUrl}>
                            <FacebookIcon size={36} round />
                          </FacebookShareButton>

                          <TelegramShareButton
                            url={shareUrl}
                            title={shareTitle}
                          >
                            <TelegramIcon size={36} round />
                          </TelegramShareButton>
                        </div>

                        {/* Copy link */}
                        <button
                          onClick={handleCopy}
                          className="w-full flex items-center gap-2 px-3 py-2 rounded-lg border border-gray-200 hover:bg-gray-50 text-sm text-gray-700 transition-colors"
                        >
                          <Icon
                            icon={copied ? "ph:check-circle-fill" : "ph:link"}
                            className={`w-4 h-4 ${copied ? "text-green-500" : "text-gray-500"}`}
                          />
                          {copied ? "Link copied!" : "Copy link"}
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* Right column — comments */}
            <div className="w-full md:w-1/2 flex flex-col">
              {/* Comments Header */}
              <div className="p-6 border-b border-gray-200 flex items-center justify-between">
                <h3 className="text-xl font-bold text-gray-900">Reactions</h3>
                <button
                  onClick={closeModal}
                  className="p-2 text-gray-500 hover:text-gray-700 rounded-lg hover:bg-gray-100"
                >
                  <Icon icon="ph:x" className="w-5 h-5" />
                </button>
              </div>

              {/* Comments List */}
              <div className="flex-1 overflow-y-auto p-6">
                {commentsLoading ? (
                  <div className="flex items-center justify-center h-32">
                    <Icon
                      icon="svg-spinners:ring-resize"
                      className="w-8 h-8 text-primary"
                    />
                  </div>
                ) : comments.length === 0 ? (
                  <div className="text-center py-8 text-gray-500">
                    No reactions yet. Be the first to comment!
                  </div>
                ) : (
                  <div className="space-y-6">
                    {comments
                      .filter((c) => !c.parent)
                      .map((comment) => renderComment(comment))}
                  </div>
                )}
              </div>

              {/* Comment Input */}
              <div className="p-6 border-t border-gray-200">
                {replyTo && (
                  <div className="mb-3 p-3 bg-blue-50 rounded-lg flex items-center justify-between">
                    <span className="text-sm text-gray-700">
                      Replying to{" "}
                      <span className="font-semibold">
                        {replyTo.account.name}
                      </span>
                    </span>
                    <button
                      onClick={cancelReply}
                      className="text-gray-500 hover:text-gray-700"
                    >
                      <Icon icon="ph:x" className="w-4 h-4" />
                    </button>
                  </div>
                )}

                <div className="flex items-center border border-gray-300 rounded-full">
                  <textarea
                    ref={commentInputRef}
                    value={commentText}
                    onChange={(e) => setCommentText(e.target.value)}
                    placeholder="Share your thoughts..."
                    className="w-[95%] h-full px-4 py-3 focus:outline-none focus:ring-0 resize-none"
                    rows={1}
                  />
                  <button
                    onClick={handleSubmitComment}
                    disabled={!commentText.trim() || submittingComment}
                    className="text-black rounded-lg mr-3 flex items-center gap-2"
                  >
                    {submittingComment ? (
                      <Icon
                        icon="svg-spinners:ring-resize"
                        className="w-5 h-5"
                      />
                    ) : (
                      <Icon icon="ph:paper-plane-tilt" className="w-5 h-5" />
                    )}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ListDetailPage;

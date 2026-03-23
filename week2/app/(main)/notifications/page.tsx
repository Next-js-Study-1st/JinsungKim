const mockNotifications = [
  "sohee님이 회원님을 팔로우하기 시작했습니다.",
  "minho님이 회원님의 게시글을 좋아합니다.",
  "jinsung님이 댓글을 남겼습니다.",
];

export default function NotificationsPage() {
  return (
    <div className="space-y-3">
      {mockNotifications.map((notification) => (
        <div key={notification} className="rounded-xl border border-line bg-card p-4 text-sm">
          {notification}
        </div>
      ))}
    </div>
  );
}

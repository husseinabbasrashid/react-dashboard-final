// Skeleton loader — يُعرض بدل Spinner أثناء تحميل بيانات المستخدمين
const SkeletonCard = () => (
  <article className="user-card user-card--skeleton" aria-hidden="true">
    <div className="skeleton skeleton--avatar" />
    <div className="user-card__body">
      <div className="skeleton skeleton--line skeleton--line-name" />
      <div className="skeleton skeleton--line skeleton--line-email" />
    </div>
    <div className="skeleton skeleton--badge" />
  </article>
)

export const SkeletonGrid = ({ count = 6 }: { count?: number }) => (
  <div className="users-grid" aria-label="جاري تحميل المستخدمين" aria-busy="true">
    {Array.from({ length: count }, (_, i) => (
      <SkeletonCard key={i} />
    ))}
  </div>
)

export default SkeletonCard

import { memo, useState } from 'react'
import type { User } from '@/types'

/* ── Fallback SVG icon when avatar fails to load ── */
const UserIcon = () => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.5"
    strokeLinecap="round"
    strokeLinejoin="round"
    className="user-fallback-icon"
    aria-hidden="true"
  >
    <circle cx="12" cy="8" r="4" />
    <path d="M4 20c0-4 3.6-7 8-7s8 3 8 7" />
  </svg>
)

interface UserCardProps {
  user: User
}

const UserCard = memo(({ user }: UserCardProps) => {
  const [imgError, setImgError] = useState(false)
  const fullName = `${user.first_name} ${user.last_name}`

  return (
    <article className="user-card" aria-label={fullName}>
      {/* ── Avatar with gradient ring ── */}
      <div className="user-card__avatar">
        {!imgError && user.avatar ? (
          <img
            src={user.avatar}
            alt={fullName}
            className="user-card__avatar-img"
            loading="lazy"
            width={60}
            height={60}
            onError={() => setImgError(true)}
          />
        ) : (
          <div className="user-card__avatar-fallback">
            <UserIcon />
          </div>
        )}
      </div>

      {/* ── Info ── */}
      <div className="user-card__body">
        <p className="user-card__name">{fullName}</p>
        <p className="user-card__email">
          <span className="user-card__email-icon">✉</span>
          {user.email}
        </p>
      </div>

      {/* ── ID Badge ── */}
      <span className="user-card__id" aria-label={`معرف المستخدم ${user.id}`}>
        #{user.id}
      </span>
    </article>
  )
})

UserCard.displayName = 'UserCard'

export default UserCard

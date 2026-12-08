export const toPublicUser = (u: any, profile?: any) => ({
  id: u._id,
  name: u.name,
  email: u.email,
  role: u.role,
  phone: u.phone,
  isActive: u.isActive,
  createdAt: u.createdAt,
  ...(u.role === 'consultant'
    ? {
        profile: profile
          ? { specialization: profile.specialization, bio: profile.bio, experience: profile.experience, slots: profile.slots }
          : null,
      }
    : {}),
});

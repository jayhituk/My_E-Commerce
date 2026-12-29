const passport = require('passport');
const GoogleStrategy = require('passport-google-oauth20').Strategy;
const userModel = require('../models/userModel');

passport.use(
  new GoogleStrategy(
    {
      clientID: process.env.GOOGLE_CLIENT_ID,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET,
      callbackURL: process.env.GOOGLE_CALLBACK_URL,
    },
    async (accessToken, refreshToken, profile, done) => {
      try {
        const email = profile.emails?.[0]?.value;

        if (!email) {
          return done(null, false, { message: 'Email not provided by Google' });
        }

        let user = await userModel.findOne({ email });

        if (!user) {
          user = await userModel.create({
            fullName: {
              firstname: profile.name?.givenName || profile.displayName || 'User',
              lastname: profile.name?.familyName || '',
            },
            email,
            googleId: profile.id,
            isVerified: true, // Google email already verified hota hai
          });
        } else if (!user.googleId) {
          user.googleId = profile.id;
          user.isVerified = true;
          await user.save();
        }

        if (user.isBlocked) {
          return done(null, false, {
            message: 'Your account has been blocked by the admin.',
          });
        }

        return done(null, user);
      } catch (error) {
        return done(error, null);
      }
    }
  )
);

module.exports = passport;

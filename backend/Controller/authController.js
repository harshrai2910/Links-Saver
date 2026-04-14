const User = require("../model/auth");
const { check, validationResult } = require("express-validator");
const bcrypt = require("bcrypt");

exports.postLogin = async (req, res, next) => {
  const { email, password } = req.body;
  const user = await User.findOne({ email: email });

  if (!user) {
    return res.status(422).json({ message: "invalid email or password" });
  }

  const isMatch = await bcrypt.compare(password, user.password);
  if (!isMatch) {
    return res.status(422).json({ message: "invalid email or password" });
  }

  req.session.isLoggedIn = true;
  req.session.user = {
    userId: user._id.toString(),
  };

  await req.session.save();
  return res.status(200).json({ isLoggedIn: true });
};

exports.postSignUp = [
  check("firstName")
    .trim()
    .isLength({ min: 2 })
    .withMessage("first name must contain 2 character")
    .matches(/^[a-zA-Z\s]+$/)
    .withMessage("first name can only contain letters"),

  check("lastName")
    .trim()
    .matches(/^[a-zA-Z\s]+$/)
    .withMessage("last name can only contain letters"),

  check("email").trim().isEmail().withMessage("please enter a valid email"),

  check("password")
    .trim()
    .isLength({ min: 8 })
    .withMessage("password must contain 8 charachters")
    .matches(/[a-z]/)
    .withMessage("password must contains a lowercase letter")
    .matches(/[A-Z]/)
    .withMessage("password must contains a uppercase letter")
    .matches(/[!@#$%^&*(),.?":{}|<>]/)
    .withMessage("password should contain a special symbot"),

  check("confirmPassword")
    .trim()
    .custom((val, { req }) => {
      if (val != req.body.password) {
        throw new Error("password dosen't match");
      }
      return true;
    }),

  (req, res, next) => {
    const { firstName, lastName, email, password, confirmPassword } = req.body;
    const errors = validationResult(req);

    console.log(req.body);

    if (!errors.isEmpty()) {
      return res.status(400).json({
        errors: errors.array(),
      });
    }

    bcrypt
      .hash(password, 12)
      .then((hashedPassword) => {
        const user = new User({
          firstName,
          lastName,
          email,
          password: hashedPassword,
        });
        user.save();
        return res.status(200).json({ message: "success" });
      })
      .catch((err) => {
        console.log("error while hashing", err);
        return res.status(400).json({ message: "something went wrong" });
      });
  },
];

exports.getAuthStatus = (req, res, next) => {
  if (req.session.isLoggedIn) {
    return res.status(200).json({
      isLoggedIn: true,
    });
  }

  return res.status(200).json({
    isLoggedIn: false,
  });
};

exports.postLogout = async (req, res, next) => {
  req.session.destroy((err) => {
    if (err) {
      console.log(err);
    }
    res.clearCookie("connect.sid").json("logout successfully");
  });
};

exports.getUserData = async (req, res, _) => {
  if (req.session.isLoggedIn) {
    const id = req.session.user.userId;
    const data = await User.find({ _id: id });
    return res.json(data);
  }
  return res.json({ mes: "not logged in" });
};

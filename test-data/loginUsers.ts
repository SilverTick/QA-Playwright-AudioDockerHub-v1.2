interface UserCredentials {
  username: string | undefined;
  password: string | undefined;
  cfmPassword: string | undefined;
}

interface Users {
  commonUser01: UserCredentials;
  commonUser02: UserCredentials;
  commonUser03: UserCredentials;
  adminUser01: UserCredentials;
}

const users: Users = {
  commonUser01: {
    username: process.env.COMMONUSER01_USERNAME,
    password: process.env.COMMONUSER01_PASSWORD,
    cfmPassword: process.env.COMMONUSER01_PASSWORD
  },
  commonUser02: {
    username: process.env.COMMONUSER02_USERNAME,
    password: process.env.COMMONUSER02_PASSWORD,
    cfmPassword: process.env.COMMONUSER02_PASSWORD
  },
  commonUser03: {
    username: process.env.COMMONUSER03_USERNAME,
    password: process.env.COMMONUSER03_PASSWORD,
    cfmPassword: process.env.COMMONUSER03_PASSWORD
  },
  adminUser01: {
    username: process.env.ADMINUSER01_USERNAME,
    password: process.env.ADMINUSER01_PASSWORD,
    cfmPassword: process.env.ADMINUSER01_PASSWORD
  }
};

export default users;

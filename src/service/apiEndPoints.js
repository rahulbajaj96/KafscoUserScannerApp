const baseURL = 'http://3.253.146.194:3001/';
const apiUri = {
    auth: {
        login: 'api/v1/users/login', //email,password,device_type = {1 for android ,2 for IOS},device_token in Form Data
        logout: 'auth/logout',
        socialLogin: 'webapi/v1/CRM/login/emaillogin.php', 
        signup: 'api/v1/users/signup', 
        forgot:"api/v1/users/forgot-password",
        reset:"api/v1/users/reset-password",
    },
    users: {
        getProfile: 'api/v1/users/profile',
        getUserById: 'api/users/4',
        udpateUserById: 'api/users/2', 
        userExistsByuserName: 'api/users/exists/?userName=Admin',
    },
    events: {
        fetchevents: 'api/v1/events/fetch?lat=',
        getEventById:"api/v1/events/geteventbyid/"
    },

    categories: {
        getallcategories: 'api/v1/categories/getallcategories',
        // getCrumInstancesById: 'api/cruminstances/15',
    },
  
    commentInstances: {
        getAllCommentInstances: 'api/commentinstances/',
        getCommentInstancesById: 'api/commentinstances/15',
    },
  
};

export { apiUri, baseURL };
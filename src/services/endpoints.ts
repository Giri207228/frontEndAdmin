

    const endpoints = {
        // All endpoints under /api/
        login: '/api/auth/login',
        register: '/api/auth/register',
        sendEmailOtp: '/api/auth/send-email-otp',
        verifyEmailOtp: "/api/auth/verify-email-otp",
        sendMobileOtp: "/api/auth/send-mobile-otp",
        verifyMobileOtp: "/api/auth/verify-mobile-otp",
        Syllabus: '/api/syllabus/upload',
        uploadPQP: '/api/pqp/pqpupload',
        uploadAnswer: '/api/answerkey/uploadbyAnswer',
        uploadResult: '/api/result/Resultupload',
        uploadCutoff: '/api/cutoff/upload',
        createJobpost: '/api/jobpost/create',           // ✅ Move under /api/
        adminCard: '/api/admit-card/generate-by-job?jobPostId=',
        createQuestionpapers: '/api/question-paper/create?jobPostId=',
        getCategories: "/api/jobpost/categories",       // ✅ Move under /api/
        examRelease: "/api/examAssignment/assign?jobPostId=", // ✅ Move under /api/
    }

    export default endpoints
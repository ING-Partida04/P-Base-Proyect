import { toast } from 'sonner';

export const Alert_Error = (title, text) => {
    return toast.error(title, {
        description: text,
        duration: 5000,

        classNames: {
            title: "alert-title",
            description: "alert-text",
        },
    });
};

export const Alert_Success = (title, text) => {
    return toast.success(title, {
        description: text,
        duration: 5000,

        classNames: {
            title: "alert-title",
            description: "alert-text",
        },
    });
};

export const Alert_Warning = (title, text) => {
    return toast.warning(title, {
        description: text,
        duration: 5000,

        classNames: {
            title: "alert-title",
            description: "alert-text",
        },
    });
};

export const Alert_Info = (title, text) => {
    return toast.info(title, {
        description: text,
        duration: 5000,

        classNames: {
            title: "alert-title",
            description: "alert-text",
        },
    });
};
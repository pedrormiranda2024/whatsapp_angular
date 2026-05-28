export interface User {
    name: {
        first: string;
        last: string;
    };

    picture: {
        large: string;
        medium: string;
        thumbnail: string;
    };

    email: string;

    location: {
    city: string;
    state: string;
    country: string;

    street: {
        name: string;
        number: number;
    };
};
}

export interface UserResponse {
    results: User[];
}
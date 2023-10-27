export const Modalstyle = {
    Container: {
        position: 'absolute' as 'absolute',
        top: '50%',
        left: '50%',
        transform: 'translate(-50%, -50%)',
        width: 400,
        minHeight: 400,
        bgcolor: 'background.paper',
        boxShadow: 24,
        p: 2,
        flex: 1,
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center'
    },
    Center: {
        textAlign: 'center'
    }
};

export const GoogleClientId =
    '721080389797-d3rntcgpl29i3cbc5dej6ar5fa7kpkkm.apps.googleusercontent.com';

export const ServerDomain = '127.0.0.1';

/**
 * @param location: string
 * @param method: string
 * @param token: string
 * @param body: any
 */
export const api: Function = async (
    location: string,
    method: string,
    token: string,
    body: { key: string; value: string }
): Promise<Response> => {
    // Build the request
    const requestOptions = {
        method: method,
        headers: {
            'Content-Type': 'application/json',
            ...(token && { Authorization: 'Token ' + token })
        },
        ...(method == 'POST' && { body: JSON.stringify(body) })
    };

    try {
        // Send the request
        const response = await fetch(
            'http://' + ServerDomain + ':8000/api/' + location,
            requestOptions
        ).then((res: Response) => {
            return res;
        });

        return response;
    } catch (error) {
        // Return an error response if the request fails
        const response: Response = Response.error();
        return response;
    }
};

export const stripePublishableApiKey =
    'pk_test_51Nom8LFp7jkXrIuBXfMJCRGTeaITqkLYCiEWNWXwjXnmHPf4hE3tzTj9zAl02srMrthpGmlCwn7WR243d2d4TChm00TqtnWOSS';

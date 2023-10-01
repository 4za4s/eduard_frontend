export const Modalstyle = {
    position: 'absolute' as 'absolute',
    top: '50%',
    left: '50%',
    transform: 'translate(-50%, -50%)',
    width: 400,
    bgcolor: 'background.paper',
    boxShadow: 24,
    p: 4
};

export const GoogleClientId =
    '721080389797-d3rntcgpl29i3cbc5dej6ar5fa7kpkkm.apps.googleusercontent.com';

export const api: Function = async (
    location: string,
    body: any
): Promise<Response> => {
    const requestOptions = {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(body)
    };

    const response = await fetch(
        'http://127.0.0.1:8000/api/' + location + '/',
        requestOptions
    );

    return response.json();
};

export const stripePublishableApiKey =
    'pk_test_51Nom8LFp7jkXrIuBXfMJCRGTeaITqkLYCiEWNWXwjXnmHPf4hE3tzTj9zAl02srMrthpGmlCwn7WR243d2d4TChm00TqtnWOSS';

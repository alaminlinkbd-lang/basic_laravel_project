// resources/js/Layouts/Layout.tsx
import { Head, Link } from '@inertiajs/react';
import { ReactNode } from 'react';

interface LayoutProps {
    children: ReactNode;
    title?: string;
}

const Layout = ({ children, title }: LayoutProps) => {
    return (
        <>
            <Head>
                <title>{title || 'ChayatalBD - Graphic Resources Platform'}</title>
                <meta charSet="utf-8" />
                <meta name="viewport" content="width=device-width, initial-scale=1.0" />
                <meta name="description" content="The largest platform of graphic resources in Bangladesh" />
                
                {/* Favicon */}
                {/* <link rel="icon" href="/favicon.ico" /> */}
                
                {/* Font Awesome */}
                <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.7.2/css/all.min.css" />
                
                {/* Bootstrap CSS */}
                <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.0.2/dist/css/bootstrap.min.css" rel="stylesheet" />
                
                {/* Google Fonts - Poppins */}
                <link href="https://fonts.googleapis.com/css2?family=Poppins:ital,wght@0,100;0,200;0,300;0,400;0,500;0,600;0,700;0,800;0,900;1,100;1,200;1,300;1,400;1,500;1,600;1,700;1,800;1,900&display=swap" rel="stylesheet" />
            </Head>

            {/* Global styles */}
            <style>{`
                * {
                    padding: 0;
                    margin: 0;
                    box-sizing: border-box;
                }
                
                body {
                    font-family: "Poppins", sans-serif;
                    font-size: 13px;
                    overflow-x: hidden;
                }
                
                p {
                    margin-bottom: 0;
                }
                
                a {
                    text-decoration: none;
                    color: #585858;
                    font-weight: 600;
                    padding: 10px;
                }
                
                a:hover {
                    color: #24BFA5;
                }
                
                .margin_top_all_box {
                    margin-top: 10rem;
                }
                
                .margin_top {
                    margin-top: 8rem;
                }
                
                .diplay_none {
                    display: none;
                }
                
                .h1, h1 {
                    margin-bottom: 0;
                }
                
                .box_icon .fa:hover {
                    color: #269279;
                }
            `}</style>

            {/* Main content */}
            <main>
                {children}
            </main>

            {/* Bootstrap JS Bundle with Popper */}
            <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.0.2/dist/js/bootstrap.bundle.min.js"></script>
            
            {/* jQuery */}
            <script src="https://cdnjs.cloudflare.com/ajax/libs/jquery/3.7.1/jquery.min.js"></script>
        </>
    );
};

export default Layout;
import {ApplicationList, Header} from "@/components";

export const App = () => {
    return (
        <main className="main">
            <div className="container">
                <div className="main__grid box">
                    <Header/>
                    <ApplicationList/>
                </div>
            </div>
        </main>
    );
};

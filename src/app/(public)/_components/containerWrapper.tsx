import Loading from "@/components/loading";

interface IContainerWrapper {
    children: React.ReactNode;
}

const ContainerWrapper = ({ children, }: IContainerWrapper) => {
    return (
        <Loading>
            <div className="relative min-h-screen overflow-x-hidden bg-[length:120%_300%] bg-top">
                {children}
            </div>
        </Loading>
    );
};

export default ContainerWrapper

import { Component } from "react";

class ErrorBoundary extends Component {
    state = { hasError: false };

    static getDerivedStateFromError() {
        return { hasError: true };
    }

    componentDidCatch(error) {
        console.error("Food Waste System Error:", error);
    }

    render() {
        if (this.state.hasError) {
            return (
                <div className="flex-1 p-6 text-center">
                    <h2 className="text-2xl font-bold text-red-600">
                        Something Went Wrong!
                    </h2>

                    <p className="mt-3 text-gray-600">
                        Unable to load the Food Waste Management System.
                        Please try again later.
                    </p>

                    <button
                        onClick={() => window.location.reload()}
                        className="mt-5 rounded-lg bg-green-600 px-5 py-2 text-white hover:bg-green-700"
                    >
                        Try Again
                    </button>
                </div>
            );
        }

        return this.props.children;
    }
}

export default ErrorBoundary

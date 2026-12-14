
import React from 'react'

const ConditionalStatements = () => {

    function Admin() {
        return <h2>Admin Panel</h2>
    }

    function User() {
        return <h2>User Panel</h2>
    }

    const isAdminorUser = false;
    const isAdmin = true;
    const marks = 25;

    return (
        <div>

            <h1>Conditional Statements Example</h1>

            {/* 1. AND Operator */}
            <h2>Show Only if condition is true (&& operator)</h2>

            {isAdmin && <p>Welcome Admin</p>}

            {/* 2. Ternary Operator */}
            <div>
                <h3>Render different Components based on condition</h3>

                {isAdminorUser ? <Admin /> : <User />}
            </div>

            {/* 3. Conditional Styling */}
            <div>

                <p style={{
                    color: marks >= 35 ? "green" : "red",
                    fontSize: "30px"
                }}>
                    {marks >= 35 ? "Pass" : "Fail"}
                </p>

            </div>

        </div>
    )
}

export default ConditionalStatements;
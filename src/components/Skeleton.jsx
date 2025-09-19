import React from 'react';

function Skeleton({user,name,website,email,onclick}) {
    return (
        <>

            <div className="card bg-base-100 w-1/2 shadow-sm flex flex-row">

                <div className="card-body">
                    <h2 className="card-title w-max text-success tex-center">{user}</h2>
                  <div>{name}</div>
                    <div>{website}</div>
                    <div>{email}</div>
                    <div className="card-actions justify-end">
                        <button className="btn btn-primary " onClick={onclick}>Details</button>
                    </div>
                </div>
            </div>
        </>
    );
}

export default Skeleton;
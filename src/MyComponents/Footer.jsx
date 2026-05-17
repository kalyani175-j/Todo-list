import React from 'react';
const Footer = () => {
  return (
    <footer className="bg-dark text-light">
      <div className="container py-3">
        <div className="row">
          {/* Left Section */}
          <div className="col-md-6 text-center text-md-start">
            <h5>MyTodosList</h5>
            <p className="mb-0">
              Manage your daily tasks easily and stay productive.
            </p>
          </div>
          {/* Right Section */}
          <div className="col-md-6 text-center text-md-end mt-3 mt-md-0">
            <p className="mb-1">
              © {new Date().getFullYear()} All Rights Reserved
            </p>
            <small>
              Built with ❤️ using React
            </small>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;


// import React from 'react'

// const Footer = () => {
//   // let footerStyle={
//   //   position: "absolute",
//   //   top: "122vh",
//   //   width: "100%"
//   // }
//   return (
//     <footer className='bg-dark text-light'>
//       <p className='text-center'>
        
//       Copyright &copy; MyTodosList.com
//       </p>

//     </footer>
//   )
// }

// export default Footer

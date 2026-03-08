// SPDX-License-Identifier: GPL-3.0

pragma solidity >=0.7.0 <0.9.0;
//this import allows for the use of console.log which allows to print logging messages and contract variables
import "hardhat/console.sol"; //enabled only during development.

/**
 * @title Owner
 * @dev Set & change owner
 */
contract TwoOwnerContract {

    address public ownerCustomer;
    address public ownerService;

    // event for EVM logging
    event OwnerSet(address indexed oldOwner, address indexed newOwner);

    // modifier to check if caller is owner
    modifier onlyOwners() {
        // If the first argument of 'require' evaluates to 'false', execution terminates and all
        // changes to the state and to Ether balances are reverted.
        // This used to consume all gas in old EVM versions, but not anymore.
        // It is often a good idea to use 'require' to check if functions are called correctly.
        // As a second argument, you can also provide an explanation about what went wrong.
        require(msg.sender == ownerCustomer || msg.sender == ownerService,
         "Caller is not owner");
        _;
    }

    /**
     * @dev Set contract deployer as owner
     */
    constructor(address _ownerService) {

        console.log("Owner contract deployed by:", msg.sender);
        ownerCustomer = msg.sender; // 'msg.sender' is sender of current call, contract deployer for a constructor
        ownerService = _ownerService;
        emit OwnerSet(address(0), ownerCustomer);
        emit OwnerSet(address(1), ownerService);
    }

    
    // @dev Change owner
    // @param newOwnerCustomer address of new owner
    
    function changeOwner(address _newOwner) external onlyOwners {
        require( _newOwner != address(0), "New owner should not be the zero address");
        emit OwnerSet(ownerCustomer, _newOwner);
        ownerCustomer = _newOwner;
    }

    /**
     * @dev Return owner address 
     * @return address of owner
     */
    function getOwner() external view returns (address, address) {
        return (ownerCustomer, ownerService);
        
    }
} 

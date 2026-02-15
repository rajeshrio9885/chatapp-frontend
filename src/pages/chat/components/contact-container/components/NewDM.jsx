import { useState } from "react";
import React from "react";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "../../../../../components/ui/tooltip";
import { FaPlus } from "react-icons/fa6";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "../../../../../components/ui/dialog";
import { Input } from "../../../../../components/ui/input";
import { ScrollArea } from "../../../../../components/ui/scroll-area";
import { Separator } from "../../../../../components/ui/separator";
import Lottie from "react-lottie";
import { animationDefaultOption, debounce } from "../../../../../utils/utils";
import { apiClient } from "../../../../../lib/api-client";
import { getApiEndPoint } from "../../../../../utils/constant";
import { toast } from "sonner";
import ProfileInfo from "./ProfileInfo";
import { useDispatch } from "react-redux";
import {
  setContact,
  setChatType,
} from "../../../../../redux/slice/contactSlice";

const NewDM = () => {
  const [openNewContactModal, setOpenNewContactModal] = useState(false);
  const [srchContact, setSrchContact] = useState([]);
  const dispatch = useDispatch();

  const handleSearchContact = async (srchTxt) => {
    try {
      if (srchTxt) {
        const contacts = await apiClient.post(
          getApiEndPoint("SEARCH_CONTACTS"),
          {
            srchTxt,
          },
        );
        setSrchContact(contacts.data.response);
      } else {
        setSrchContact([]);
      }

      // eslint-disable-next-line no-unused-vars
    } catch (error) {
      toast.error("Something went wrong");
    }
  };
  const debounceSrch = debounce(handleSearchContact);

  const handleSelectContact = (contact) => {
    setOpenNewContactModal(false);
    setSrchContact([]);
    dispatch(setChatType("chat"));
    dispatch(setContact(contact));
  };

  return (
    <>
      <Tooltip>
        <TooltipTrigger>
          <FaPlus
            className="text-neutral-400 font-light text-opacity-90 text-start hover:text-neutral-100 cursor-pointer transition-all duration-300"
            onClick={() => setOpenNewContactModal(true)}
          />
        </TooltipTrigger>
        <TooltipContent className="bg-[#1c1b1e] border-none mb-2 p-3 text-white">
          <p>Select New Contact</p>
        </TooltipContent>
      </Tooltip>
      <Dialog open={openNewContactModal} onOpenChange={setOpenNewContactModal}>
        <DialogContent className="bg-[#181920] border-none text-white w-100 flex flex-col">
          <DialogHeader>
            <DialogTitle>Please select a contact</DialogTitle>
            <DialogDescription></DialogDescription>
          </DialogHeader>
          <div>
            <Input
              placeholder="Search contacts"
              className="rounded-lg p-6 bg-[#2c2e3b] border-none"
              onChange={(e) => debounceSrch(e.target.value)}
            />
          </div>
          {srchContact.length > 0 ? (
            <ScrollArea className="bg-[#181920] border-none text-white rounded-md border">
              <div className="p-4">
                <h4 className="mb-4 text-sm leading-none font-medium">{`Contacts Found ( ${srchContact.length} )`}</h4>
                {srchContact.map((contact) => (
                  <div
                    key={contact._id}
                    onClick={() => handleSelectContact(contact)}
                  >
                    <ProfileInfo contact={contact} />
                    <Separator className="my-2" />
                  </div>
                ))}
              </div>
            </ScrollArea>
          ) : (
            <div className="text-center">
              <Lottie
                isClickToPauseDisabled={true}
                width={100}
                height={100}
                options={animationDefaultOption}
              />
              <h6 className="font-medium text-xl">No contact found</h6>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
};

export default NewDM;
